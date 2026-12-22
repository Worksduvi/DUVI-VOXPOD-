import { ApiSlot, AppSettings, GroundingSource, LocalModelInfo } from '../types';
import { createAudioContext } from './sound';
import { runTextWithFallback, TextGenerationResult } from './aiEngine';

function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodePcmToBuffer(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer, data.byteOffset, Math.floor(data.byteLength / 2));
  const frameCount = Math.floor(dataInt16.length / numChannels);
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let ch = 0; ch < numChannels; ch++) {
    const channelData = buffer.getChannelData(ch);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + ch] / 32768.0;
    }
  }
  return buffer;
}

export interface AICallContext {
  slots: ApiSlot[];
  settings: AppSettings;
  localModels: LocalModelInfo[];
}

function getGeminiApiKey(ctx?: AICallContext): string {
  const fromSlot = ctx?.slots.find(
    (s) => s.enabled && s.provider === 'gemini' && s.apiKey.trim().length > 0
  )?.apiKey.trim();
  if (fromSlot) return fromSlot;
  const envKey = (
    import.meta as ImportMeta & { env?: Record<string, string | undefined> }
  ).env?.VITE_GEMINI_API_KEY;
  return envKey?.trim() || '';
}

interface GeminiTtsResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        inlineData?: { data?: string; mimeType?: string };
      }>;
    };
  }>;
}

export const generateTTS = async (
  text: string,
  voiceName: string,
  emotion: string,
  ctx?: AICallContext
): Promise<{ buffer: AudioBuffer; context: AudioContext }> => {
  if (ctx?.settings.offlineMode) {
    throw new Error('Offline mode active: Gemini TTS requires an internet connection.');
  }
  const apiKey = getGeminiApiKey(ctx);
  if (!apiKey) {
    throw new Error('Gemini API key not configured. Add it in Settings > Multi-API.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `Tone: ${emotion}. Content: ${text}` }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`TTS HTTP ${res.status}: ${errText.slice(0, 140)}`);
  }

  const data = (await res.json()) as GeminiTtsResponse;
  const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error('Audio no generado por el proveedor.');
  }

  const audioContext = createAudioContext(24000);
  const audioBuffer = await decodePcmToBuffer(decodeBase64(base64Audio), audioContext, 24000, 1);
  return { buffer: audioBuffer, context: audioContext };
};

export const generatePodcast = async (
  topic: string,
  duration: number,
  ctx?: AICallContext
): Promise<{ text: string; sources: GroundingSource[]; provider?: string; model?: string }> => {
  const prompt = `Genera un guión de podcast profesional sobre: ${topic}. Duración aproximada: ${duration} minutos. Incluye introducción, desarrollo y conclusión. Usa un tono cautivador.`;
  if (ctx) {
    const res: TextGenerationResult = await runTextWithFallback(
      prompt,
      ctx.slots,
      ctx.settings,
      ctx.localModels,
      { useSearch: true }
    );
    return res;
  }
  const res = await runTextWithFallback(
    prompt,
    [],
    {
      darkMode: true,
      language: 'es',
      theme: 'indigo',
      hapticEnabled: true,
      hapticSound: 1,
      offlineMode: false,
      showHeaderBanner: true,
      localEndpointOllama: 'http://localhost:11434',
      localEndpointLmStudio: 'http://localhost:1234',
      activeLocalModel: '',
      viewportMode: 'desktop',
      landscapeMode: false,
    },
    [],
    { useSearch: true }
  );
  return res;
};

export const translateText = async (
  text: string,
  target: string,
  ctx?: AICallContext
): Promise<string> => {
  const prompt = `Traduce este texto al ${target} manteniendo el estilo profesional y etiquetas entre corchetes:\n\n${text}`;
  if (!ctx) throw new Error('AI context missing');
  const res = await runTextWithFallback(prompt, ctx.slots, ctx.settings, ctx.localModels);
  return res.text;
};

export const checkFacts = async (text: string, ctx?: AICallContext): Promise<string> => {
  const prompt = `Verifica los hechos en este texto y proporciona una evaluación concisa y estructurada:\n\n${text}`;
  if (!ctx) throw new Error('AI context missing');
  const res = await runTextWithFallback(prompt, ctx.slots, ctx.settings, ctx.localModels, {
    useSearch: true,
  });
  return res.text;
};
