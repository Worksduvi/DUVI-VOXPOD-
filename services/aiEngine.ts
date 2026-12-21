import {
  ApiDetectionResult,
  ApiProviderId,
  ApiSlot,
  AppSettings,
  GroundingSource,
  LocalBenchmarkResult,
  LocalModelFamily,
  LocalModelInfo,
} from '../types';
import { FALLBACK_PRIORITY, PROVIDER_META } from '../constants';

export function detectProviderFromKey(rawKey: string): ApiProviderId {
  const key = rawKey.trim();
  if (!key) return 'unknown';
  if (key.startsWith('AIza')) return 'gemini';
  if (key.startsWith('sk-or-v1-') || key.startsWith('sk-or-')) return 'openrouter';
  if (key.startsWith('sk-ant-')) return 'claude';
  if (key.startsWith('xai-')) return 'xai';
  if (key.startsWith('pplx-')) return 'perplexity';
  if (key.startsWith('sk-proj-') || key.startsWith('sk-svcacct-')) return 'openai';
  if (key.startsWith('sk-')) return 'openai';
  return 'unknown';
}

function classifyLocalFamily(name: string): LocalModelFamily | 'Other' {
  const lower = name.toLowerCase();
  if (lower.includes('gemma')) return 'Gemma';
  if (lower.includes('qwen')) return 'Qwen';
  if (lower.includes('llama')) return 'Llama';
  if (lower.includes('phi')) return 'Phi';
  if (lower.includes('mistral') || lower.includes('mixtral')) return 'Mistral';
  return 'Other';
}

function pickBestGeminiModel(models: string[]): string {
  const preferred = [
    'gemini-4-hydrogen',
    'gemini-helium',
    'gemini-4-neon',
    'gemini-4-argon',
    'gemini-4-carbon',
    'gemini-3.5-flash-lite',
    'gemini-2.5-flash',
    'gemini-2.5-pro',
  ];
  for (const p of preferred) {
    const found = models.find((m) => m.includes(p));
    if (found) return found;
  }
  return models[0] || PROVIDER_META.gemini.defaultModel;
}

function formatErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = 9000
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

interface ModelsListResponse {
  data?: Array<{ id?: string; created?: number; owned_by?: string }>;
  models?: Array<{ name?: string; version?: string; displayName?: string }>;
}

async function probeProvider(
  provider: ApiProviderId,
  apiKey: string
): Promise<ApiDetectionResult> {
  const start = performance.now();
  const key = apiKey.trim();
  const meta = PROVIDER_META[provider];

  if (!key) {
    return {
      provider,
      model: '',
      version: '',
      details: 'Empty API key',
      endpoint: meta.defaultEndpoint,
      availableModels: [],
      ok: false,
      error: 'API key is empty',
      latencyMs: 0,
    };
  }

  try {
    if (provider === 'gemini') {
      const url = `${meta.defaultEndpoint}/models?key=${encodeURIComponent(key)}`;
      const res = await fetchWithTimeout(url, { method: 'GET' });
      const latencyMs = Math.round(performance.now() - start);
      if (!res.ok) {
        const body = await res.text().catch(() => '');
        return {
          provider,
          model: meta.defaultModel,
          version: 'v1beta',
          details: body.slice(0, 180) || `HTTP ${res.status}`,
          endpoint: meta.defaultEndpoint,
          availableModels: [],
          ok: false,
          error: `HTTP ${res.status}`,
          latencyMs,
          httpStatus: res.status,
        };
      }
      const data = (await res.json()) as ModelsListResponse;
      const names = (data.models || [])
        .map((m) => (m.name || '').replace(/^models\//, ''))
        .filter(Boolean);
      const best = pickBestGeminiModel(names);
      const sampleMeta = (data.models || []).find((m) => m.name?.includes(best));
      return {
        provider,
        model: best,
        version: sampleMeta?.version || 'v1beta',
        details: `${names.length} models available (${best})`,
        endpoint: meta.defaultEndpoint,
        availableModels: names.slice(0, 40),
        ok: true,
        latencyMs,
        httpStatus: res.status,
      };
    }

    if (provider === 'claude') {
      const url = `${meta.defaultEndpoint}/models`;
      const res = await fetchWithTimeout(url, {
        method: 'GET',
        headers: {
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
        },
      });
      const latencyMs = Math.round(performance.now() - start);
      if (!res.ok) {
        const body = await res.text().catch(() => '');
        return {
          provider,
          model: meta.defaultModel,
          version: '2023-06-01',
          details: body.slice(0, 180) || `HTTP ${res.status}`,
          endpoint: meta.defaultEndpoint,
          availableModels: [],
          ok: false,
          error: `HTTP ${res.status}`,
          latencyMs,
          httpStatus: res.status,
        };
      }
      const data = (await res.json()) as ModelsListResponse;
      const names = (data.data || []).map((m) => m.id || '').filter(Boolean);
      const best = names[0] || meta.defaultModel;
      return {
        provider,
        model: best,
        version: '2023-06-01',
        details: `${names.length} models available`,
        endpoint: meta.defaultEndpoint,
        availableModels: names.slice(0, 40),
        ok: true,
        latencyMs,
        httpStatus: res.status,
      };
    }

    if (provider === 'perplexity') {
      const res = await fetchWithTimeout(`${meta.defaultEndpoint}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: 'sonar',
          max_tokens: 4,
          messages: [{ role: 'user', content: 'ping' }],
        }),
      });
      const latencyMs = Math.round(performance.now() - start);
      if (!res.ok) {
        const body = await res.text().catch(() => '');
        return {
          provider,
          model: meta.defaultModel,
          version: 'v1',
          details: body.slice(0, 180) || `HTTP ${res.status}`,
          endpoint: meta.defaultEndpoint,
          availableModels: [],
          ok: false,
          error: `HTTP ${res.status}`,
          latencyMs,
          httpStatus: res.status,
        };
      }
      return {
        provider,
        model: 'sonar',
        version: 'v1',
        details: 'Verified via chat/completions ping',
        endpoint: meta.defaultEndpoint,
        availableModels: meta.models,
        ok: true,
        latencyMs,
        httpStatus: res.status,
      };
    }

    // OpenAI-compatible: openrouter, openai, xai, mammouth, deepseek
    const url = `${meta.defaultEndpoint}/models`;
    const headers: Record<string, string> = {
      Authorization: `Bearer ${key}`,
    };
    const res = await fetchWithTimeout(url, { method: 'GET', headers });
    const latencyMs = Math.round(performance.now() - start);
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      return {
        provider,
        model: meta.defaultModel,
        version: 'v1',
        details: body.slice(0, 180) || `HTTP ${res.status}`,
        endpoint: meta.defaultEndpoint,
        availableModels: [],
        ok: false,
        error: `HTTP ${res.status}`,
        latencyMs,
        httpStatus: res.status,
      };
    }
    const data = (await res.json()) as ModelsListResponse;
    const names = (data.data || []).map((m) => m.id || '').filter(Boolean);
    const best = names[0] || meta.defaultModel;
    return {
      provider,
      model: best,
      version: 'v1',
      details: `${names.length} models returned by live endpoint`,
      endpoint: meta.defaultEndpoint,
      availableModels: names.slice(0, 40),
      ok: true,
      latencyMs,
      httpStatus: res.status,
    };
  } catch (err) {
    const latencyMs = Math.round(performance.now() - start);
    return {
      provider,
      model: meta.defaultModel,
      version: 'v1',
      details: formatErrorMessage(err),
      endpoint: meta.defaultEndpoint,
      availableModels: [],
      ok: false,
      error: formatErrorMessage(err),
      latencyMs,
    };
  }
}

export async function testApiSlot(slot: ApiSlot): Promise<ApiDetectionResult> {
  const provider = slot.provider === 'unknown' ? detectProviderFromKey(slot.apiKey) : slot.provider;
  if (provider === 'unknown') {
    return {
      provider: 'unknown',
      model: '',
      version: '',
      details: 'Could not identify provider from key prefix.',
      endpoint: '',
      availableModels: [],
      ok: false,
      error: 'Unknown provider',
      latencyMs: 0,
    };
  }
  return probeProvider(provider, slot.apiKey);
}

export async function smartDetectAndValidateApiKey(
  rawKey: string,
  hintProvider?: ApiProviderId
): Promise<ApiDetectionResult> {
  const key = rawKey.trim();
  if (!key) {
    return {
      provider: 'unknown',
      model: '',
      version: '',
      details: 'Empty API key',
      endpoint: '',
      availableModels: [],
      ok: false,
      error: 'Empty API key',
      latencyMs: 0,
    };
  }

  const guessed = hintProvider && hintProvider !== 'unknown' ? hintProvider : detectProviderFromKey(key);

  // Ambiguous sk- keys: probe OpenAI -> DeepSeek -> Mammouth in order until one succeeds
  const candidates: ApiProviderId[] =
    guessed === 'openai' && key.startsWith('sk-') && !key.startsWith('sk-proj-')
      ? ['openai', 'deepseek', 'mammouth', 'openrouter']
      : guessed !== 'unknown'
        ? [guessed]
        : ['gemini', 'openrouter', 'openai', 'deepseek', 'mammouth', 'xai', 'claude', 'perplexity'];

  let lastResult: ApiDetectionResult | null = null;
  for (const candidate of candidates) {
    const result = await probeProvider(candidate, key);
    if (result.ok) {
      return result;
    }
    lastResult = result;
  }

  return (
    lastResult || {
      provider: guessed,
      model: '',
      version: '',
      details: 'No provider accepted this API key.',
      endpoint: '',
      availableModels: [],
      ok: false,
      error: 'Validation failed',
      latencyMs: 0,
    }
  );
}

interface OllamaTagsResponse {
  models?: Array<{ name?: string; size?: number }>;
}

export async function detectLocalModels(
  ollamaEndpoint: string,
  lmStudioEndpoint: string
): Promise<LocalModelInfo[]> {
  const found: LocalModelInfo[] = [];

  // 1. Ollama (/api/tags)
  try {
    const cleanOllama = ollamaEndpoint.replace(/\/$/, '');
    const res = await fetchWithTimeout(`${cleanOllama}/api/tags`, { method: 'GET' }, 2500);
    if (res.ok) {
      const data = (await res.json()) as OllamaTagsResponse;
      (data.models || []).forEach((m) => {
        if (!m.name) return;
        const gb = m.size ? `${(m.size / 1e9).toFixed(1)} GB` : 'local';
        found.push({
          id: `ollama:${m.name}`,
          name: m.name,
          family: classifyLocalFamily(m.name),
          source: 'ollama',
          endpoint: cleanOllama,
          sizeLabel: gb,
          available: true,
        });
      });
    }
  } catch {
    // Local Ollama server unreachable
  }

  // 2. LM Studio (/v1/models)
  try {
    const cleanLm = lmStudioEndpoint.replace(/\/$/, '');
    const res = await fetchWithTimeout(`${cleanLm}/v1/models`, { method: 'GET' }, 2500);
    if (res.ok) {
      const data = (await res.json()) as ModelsListResponse;
      (data.data || []).forEach((m) => {
        if (!m.id) return;
        found.push({
          id: `lmstudio:${m.id}`,
          name: m.id,
          family: classifyLocalFamily(m.id),
          source: 'lmstudio',
          endpoint: cleanLm,
          sizeLabel: 'LM Studio',
          available: true,
        });
      });
    }
  } catch {
    // Local LM Studio server unreachable
  }

  return found;
}

export async function callLocalModel(
  model: LocalModelInfo,
  prompt: string,
  systemPrompt?: string
): Promise<{ text: string; latencyMs: number }> {
  const start = performance.now();
  if (model.source === 'ollama') {
    const res = await fetchWithTimeout(
      `${model.endpoint}/api/generate`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: model.name,
          prompt: systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt,
          stream: false,
        }),
      },
      25000
    );
    if (!res.ok) throw new Error(`Ollama HTTP ${res.status}`);
    const data = (await res.json()) as { response?: string };
    return { text: data.response || '', latencyMs: Math.round(performance.now() - start) };
  }

  const res = await fetchWithTimeout(
    `${model.endpoint}/v1/chat/completions`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: model.name,
        messages: [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: prompt },
        ],
      }),
    },
    25000
  );
  if (!res.ok) throw new Error(`LM Studio HTTP ${res.status}`);
  const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const text = data.choices?.[0]?.message?.content || '';
  return { text, latencyMs: Math.round(performance.now() - start) };
}

export async function benchmarkLocalModel(model: LocalModelInfo): Promise<LocalBenchmarkResult> {
  const prompt = 'Respond in one concise sentence confirming you are operational.';
  try {
    const { text, latencyMs } = await callLocalModel(model, prompt);
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const approxTokens = Math.max(1, Math.round(words * 1.3));
    const tokensPerSec = latencyMs > 0 ? Number(((approxTokens / latencyMs) * 1000).toFixed(1)) : 0;
    return {
      modelId: model.id,
      latencyMs,
      tokensPerSec,
      timestamp: Date.now(),
      responsePreview: text.slice(0, 140),
      ok: true,
    };
  } catch (err) {
    return {
      modelId: model.id,
      latencyMs: 0,
      tokensPerSec: 0,
      timestamp: Date.now(),
      responsePreview: '',
      ok: false,
      error: formatErrorMessage(err),
    };
  }
}

export interface TextGenerationResult {
  text: string;
  provider: ApiProviderId;
  model: string;
  sources: GroundingSource[];
}

interface GeminiGenerateResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
    groundingMetadata?: {
      groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
    };
  }>;
}

export async function runTextWithFallback(
  prompt: string,
  slots: ApiSlot[],
  settings: AppSettings,
  localModels: LocalModelInfo[],
  options?: { systemPrompt?: string; useSearch?: boolean }
): Promise<TextGenerationResult> {
  const errors: string[] = [];

  // 1. PRIORITY 1: OpenManus Local model
  const activeLocal =
    localModels.find((m) => m.id === settings.activeLocalModel) || localModels[0] || null;
  if (activeLocal) {
    try {
      const res = await callLocalModel(activeLocal, prompt, options?.systemPrompt);
      if (res.text.trim()) {
        // Local model succeeded — strictly DO NOT call external APIs
        return {
          text: res.text,
          provider: 'local',
          model: activeLocal.name,
          sources: [],
        };
      }
    } catch (err) {
      errors.push(`local(${activeLocal.name}): ${formatErrorMessage(err)}`);
    }
  }

  if (settings.offlineMode) {
    throw new Error(
      errors.length > 0
        ? `Offline mode active. ${errors.join(' | ')}`
        : 'Offline mode active and no local model is running.'
    );
  }

  // 2. PRIORITY 2..5: OpenRouter -> Gemini -> Claude -> OpenAI (then any remaining configured slots)
  const orderedProviders: ApiProviderId[] = [
    ...FALLBACK_PRIORITY.filter((p) => p !== 'local'),
    'xai',
    'mammouth',
    'deepseek',
    'perplexity',
  ];

  const envGeminiKey = (
    import.meta as ImportMeta & { env?: Record<string, string | undefined> }
  ).env?.VITE_GEMINI_API_KEY;

  const runnableSlots: ApiSlot[] = [];
  for (const prov of orderedProviders) {
    const matches = slots.filter((s) => s.enabled && s.apiKey.trim() && s.provider === prov);
    runnableSlots.push(...matches);
  }

  if (envGeminiKey && !runnableSlots.some((s) => s.provider === 'gemini')) {
    runnableSlots.unshift({
      id: 'env-gemini',
      order: 0,
      label: 'Env Gemini',
      provider: 'gemini',
      apiKey: envGeminiKey,
      model: PROVIDER_META.gemini.defaultModel,
      version: 'v1beta',
      details: 'Environment variable',
      endpoint: PROVIDER_META.gemini.defaultEndpoint,
      enabled: true,
      lastChecked: null,
      lastStatus: 'untested',
      lastError: '',
      latencyMs: null,
    });
  }

  for (const slot of runnableSlots) {
    try {
      const model = slot.model || PROVIDER_META[slot.provider].defaultModel;
      const endpoint = slot.endpoint || PROVIDER_META[slot.provider].defaultEndpoint;

      if (slot.provider === 'gemini') {
        const body: Record<string, unknown> = {
          contents: [{ parts: [{ text: prompt }] }],
        };
        if (options?.systemPrompt) {
          body.systemInstruction = { parts: [{ text: options.systemPrompt }] };
        }
        if (options?.useSearch) {
          body.tools = [{ googleSearch: {} }];
        }
        const res = await fetchWithTimeout(
          `${endpoint}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(
            slot.apiKey.trim()
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          },
          30000
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as GeminiGenerateResponse;
        const text =
          data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
        const chunks = data.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        const sources: GroundingSource[] = chunks
          .filter((c) => Boolean(c.web?.uri))
          .map((c) => ({ uri: c.web!.uri!, title: c.web!.title || c.web!.uri! }));
        if (text.trim()) {
          return { text, provider: 'gemini', model, sources };
        }
        throw new Error('Empty response');
      }

      if (slot.provider === 'claude') {
        const res = await fetchWithTimeout(
          `${endpoint}/messages`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-api-key': slot.apiKey.trim(),
              'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify({
              model,
              max_tokens: 2048,
              ...(options?.systemPrompt ? { system: options.systemPrompt } : {}),
              messages: [{ role: 'user', content: prompt }],
            }),
          },
          30000
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { content?: Array<{ text?: string }> };
        const text = data.content?.map((c) => c.text || '').join('') || '';
        if (text.trim()) {
          return { text, provider: 'claude', model, sources: [] };
        }
        throw new Error('Empty response');
      }

      // OpenAI-compatible providers: openrouter, openai, xai, mammouth, deepseek, perplexity
      const res = await fetchWithTimeout(
        `${endpoint}/chat/completions`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${slot.apiKey.trim()}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              ...(options?.systemPrompt ? [{ role: 'system', content: options.systemPrompt }] : []),
              { role: 'user', content: prompt },
            ],
          }),
        },
        30000
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const text = data.choices?.[0]?.message?.content || '';
      if (text.trim()) {
        return { text, provider: slot.provider, model, sources: [] };
      }
      throw new Error('Empty response');
    } catch (err) {
      errors.push(`${slot.provider}: ${formatErrorMessage(err)}`);
    }
  }

  if (runnableSlots.length === 0) {
    throw new Error('No configured API key or active local model found.');
  }
  throw new Error(`All configured providers failed: ${errors.join(' | ')}`);
}
