# Estado del Proyecto: DuviVox & DuviPod Pro Studio (JAMKAI v2.6.0-stable)

## 1. Stack y Dependencias
- React 19.2.3, TypeScript 5.8.2, Vite 6.2.0 (`base: './'` para GitHub Pages), Recharts 2.12.7, Lucide React 0.344.0.
- Sin dependencias npm nuevas. Sin URLs de imágenes/audio de terceros.

## 2. Arquitectura y Archivos Principales
- **Identidad & PWA:** `/public/icon.svg`, `/public/pwa-192x192.png`, `/public/pwa-512x512.png`, `/public/pwa-maskable-512x512.png`, `/public/apple-touch-icon.png`, `/public/manifest.webmanifest`, `/public/sw.js`, `/.github/workflows/deploy.yml`, `/hooks/usePWAInstall.ts`, `/components/BrandLogo.tsx`, `/components/SplashScreen.tsx`, `/components/PWAInstallButton.tsx`, `/components/OfflineIndicator.tsx`.
- **Persistencia & Servicios:** `/services/db.ts` (IndexedDB `jamkai_duvivox_db`: `kv`, `history`, `api_slots`, `memory`, `backups`), `/services/i18n.ts` (`es`/`en`/`zh`), `/services/hapticAssets.ts` + `/services/sound.ts` (3 sonidos hápticos WAV base64 ON/OFF, campana Pomodoro y mezclador ambiental offline Web Audio, export WAV), `/services/aiEngine.ts` (Multi-API real + OpenManus Local + fallback `local → openrouter → gemini → claude → openai`), `/services/gemini.ts` (TTS/Podcast/Translate/FactCheck sin `process.env`).
- **UI & Ajustes:** `/index.css` (dark/light + 3 temas: `indigo`, `emerald`, `amber` + botón rueda arcoíris), `/components/SettingsPanel.tsx`, `/components/ApiManagerPanel.tsx`, `/components/OpenManusPanel.tsx`, `/components/LegalModal.tsx`, `/components/ToastContainer.tsx`, `/components/TopBar.tsx`, `/components/Sidebar.tsx` (incluye barra inferior móvil), `/components/AudioPlayer.tsx`, `/components/AtmosMixer.tsx`, `/components/PodcastStudio.tsx`, `/components/Stats.tsx`.

## 3. Correcciones Aplicadas
- Eliminado `importmap` React 18 en conflicto y creado `/index.css` faltante (antes 404).
- Eliminados `window.alert` (sustituidos por Toasts y modales) y llamadas externas de audio (Mixkit/SoundHelix).
- Corregido `AudioPlayer` (waveform real determinista, cierre de `AudioContext`, botones Reiniciar/Mute/WAV funcionales).
- Corregido `Stats` (métricas reales desde IndexedDB en vez de datos fijos).
- Corregido `services/gemini.ts` (eliminado crash `process is not defined` en navegador).
- Añadida navegación móvil responsive (`<nav>` inferior en pantallas `< lg`).

## 4. Expansión v2.6 (UI, Local IA, Manual y Suite Pro)
- **Identidad visual:** `BrandLogo.tsx` (ecualizador animado en bucle + halo luminoso en hover), `HeaderBanner.tsx` (cabecera rectangular con ondas/ecualizador SVG offline + botón ocular persistido en `AppSettings.showHeaderBanner`), `Sidebar.tsx` (menú inferior 60% opacidad).
- **TopBar & i18n:** Eliminados textos `"Iniciar"` e `"IndexedDB"`; añadidos botones de modo oscuro/claro e selector de idioma (`es`/`en`/`zh`) junto al Pomodoro; etiquetas de emociones y Pomodoro internacionalizadas.
- **Manual, Hugging Face y Especialista:** `AppManualPanel.tsx` (6 páginas con paginación en Ajustes), catálogo compatible bajo demanda `HF_COMPATIBLE_MODELS` en `OpenManusPanel.tsx` (solo modelos de texto Ollama/LM Studio compatibles; aviso honesto de TTS), `services/specialistKnowledge.ts` + `StudioSpecialistChat.tsx` (chat especialista usando modelo local ligero con fallback offline y persistencia IndexedDB `duvivox_specialist_chat`).
- **Expansión Pro (cumplimiento Google/copyright):** `VoxProToolkit.tsx` (telemetría WPM, 6 plantillas originales, marcadores extra, buscar/reemplazar, export `.TXT`), `PodcastStudio.tsx` (formatos, audiencia, ideas originales, export `.TXT`/`.MD`), `AtmosMixer.tsx` (5 presets, volumen maestro, temporizador de apagado en `services/sound.ts`).

## 5. Rebrand DUVI VOXPOD & Fondo Marea
- **Marca:** Renombrado visible a `DUVI VOXPOD` con subtítulo `JAMKAI STUDIO` (`services/i18n.ts`, `SplashScreen.tsx`, `BrandLogo.tsx`, `index.html`, `public/manifest.webmanifest`, `AppManualPanel.tsx`, `services/specialistKnowledge.ts`).
- **Estética:** Degradado morado-a-negro (`index.css`), `AmbientWaveBackdrop.tsx` (ondas, fragmentos de ecualizador y partículas fluctuando suave), halo luminoso blanco/gris 40% en hover de botones.
- **Utilidades extra:** Limpiador de formato y alerta de frases largas en `VoxProToolkit.tsx`; generador de Show Notes/capítulos + 3 ideas extra en `PodcastStudio.tsx`; distribución real VOX/Podcast y export CSV en `Stats.tsx`.

## 6. Fix CI GitHub & 3 Temas 3D
- **Fix ERESOLVE React 19:** Actualizados `recharts` a `2.15.4` y `lucide-react` a `0.500.0` en `package.json` para compatibilidad nativa con `react@^19.2.3` en `npm install --no-audit --no-fund`.
- **3 temas nuevos 3D (`index.css`, `types.ts`, `services/i18n.ts`, `components/SettingsPanel.tsx`, `App.tsx`):** `ocean` (Océano 3D), `crimson` (Rubí Carbón 3D) y `platinum` (Titanio Aura 3D) con degradados por capas, texturas micro-CSS 3D y soporte oscuro/claro.

## 7. PWA Install, Transparencia, 2 Temas Extras & Switch 60%
- **Botón Install App (`components/PWAInstallButton.tsx`, `services/i18n.ts`):** Siempre visible cuando no está instalada (prompt nativo si hay `beforeinstallprompt`, guía iOS en Safari o guía navegador en fallback).
- **Transparencia y fondo dinámico (`index.css`, `components/AmbientWaveBackdrop.tsx`):** Opacidad de bloques reducida (`--studio-surface` 0.34–0.46, `--studio-bg-elevated` 0.60, `blur(12px)`) y mayor contraste en ondas SVG.
- **Selector de temas en TopBar y 2 temas nuevos (`types.ts`, `index.css`, `services/i18n.ts`, `components/TopBar.tsx`, `components/SettingsPanel.tsx`, `App.tsx`):** Añadidos `aurora` (Aurora Neón 3D) y `sunset` (Ocaso Solar 3D) — total 8 temas — con botón selector junto al Pomodoro.
- **Menús tipo switch al 60% (`index.css`, `components/TopBar.tsx`, `components/SettingsPanel.tsx`):** Clase `.switch-menu-60` aplicada a menús desplegables de tema/idioma y barra de sub-pestañas de Ajustes (mantiene `.bottom-nav-60` en móvil).

## 8. Modos Responsive/Horizontal, Ecualizador Vinilo 3D & +15% Transparencia
- **Selector Mobile / Tablet / Escritorio + Horizontal (`types.ts`, `constants.tsx`, `services/i18n.ts`, `components/TopBar.tsx`, `App.tsx`, `index.css`):** Botón en TopBar persistido en `AppSettings` (`viewportMode`, `landscapeMode`) con marco adaptable y estilos para modo horizontal real y simulado.
- **Ecualizador degradado interactivo (`components/HeaderBanner.tsx`, `services/sound.ts`, `index.css`):** Barras con degradados multicolor, disolución radial y ondas tipo pisadas sobre agua al tocar/hacer clic, más síntesis Web Audio 3D de disco de vinilo con eco estéreo expansivo (`playVinylRippleSound`).
- **Transparencia extra (`index.css`):** Reducción adicional de ~15% en opacidad de paneles, elevación, menús switch y navegación inferior (`blur(8px)`) para resaltar el fondo dinámico.

## 9. Fix Selector iPad/Escritorio Chrome, Teleprompter, .SRT & Pack Nuevo
- **Fix selector vista iPad / Escritorio (`components/TopBar.tsx`, `index.css`, `App.tsx`, `services/i18n.ts`):** Menús desplegables de TopBar renderizados con `createPortal(..., document.body)` (`position: fixed`, `z-[9999]`, cierre por `pointerdown`/`Escape`/`resize`) para evitar recorte por `overflow-x: auto`/`overflow-hidden`; barra de dispositivos estilo Chrome flotante fuera del marco cuando `viewportMode !== 'desktop'` con cambio directo Escritorio/iPad/Móvil, badge de dimensiones y rotación horizontal.
- **2 funciones nuevas offline (`components/VoxProToolkit.tsx`, `services/i18n.ts`):** Teleprompter en vivo (portal modal `z-[96]`, auto-scroll sincronizado a WPM, velocidad `0.5x–2.0x`, tamaño de fuente, modo espejo, atajos `Space`/`Esc`) y exportación de subtítulos `.SRT` + copiado limpio sin etiquetas `[...]`.
- **Pack de contenido nuevo (`components/VoxProToolkit.tsx`, `services/i18n.ts`):** 18 guiones originales libres de derechos (6 por idioma `es`/`en`/`zh`: reel, story, news, tutorial, motivation, qa) con filtro `Todos` / `Clásico` / `Pack Nuevo` y badge identificador.

## 10. Auditoría Integral, Reparación de Fallos & Puente de Estudio
- **AudioPlayer Interactivo (`components/AudioPlayer.tsx`, `services/i18n.ts`):** Waveform interactivo con scrubbing/seek por clic y arrastre táctil, tiempo actual / duración en vivo, y soporte de flechas de teclado (+/- 3s).
- **Persistencia de Audio en AtmosMixer (`components/AtmosMixer.tsx`):** Eliminado corte de audio al cambiar de pestaña para permitir escribir guiones con atmósfera de fondo; sincronización automática de volúmenes activos al montar.
- **Puente DuviPod AI -> VOX Studio (`components/PodcastStudio.tsx`, `App.tsx`, `services/i18n.ts`):** Botón directo "Enviar a VOX Studio" para cargar el guión generado y cambiar de pestaña en un solo toque sin tener que copiar/pegar manualmente.
- **Síntesis de Voz Resiliente Offline (`services/sound.ts`, `App.tsx`, `services/i18n.ts`):** Motor procedural de formantes vocales + SpeechSynthesis como fallback ante ausencia de API key o modo offline, garantizando generación, waveform, seek y exportación WAV inmediata sin bloqueos.
- **Ajustes de Interfaz en Marco Móvil (`index.css`):** Ancho y posición adaptados para el diálogo flotante del Especialista en vista simulada móvil.
