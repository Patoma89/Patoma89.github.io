# Patoma89 App Center

Centro de aplicaciones web para el portafolio de **[@Patoma89](https://github.com/Patoma89)** (`Suite Pulse` & `Suite Scope` para Windows x64).

- **100% estático y 0% telemetría:** sin dependencias externas ni trackers.
- **Sincronización automática sin límites de API:** el workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) ejecuta [`scripts/generate-catalog.mjs`](scripts/generate-catalog.mjs) cada 30 minutos (con `GITHUB_TOKEN`) para generar `catalog.json` con todas las releases y metadatos actualizados y desplegarlo en GitHub Pages cuando hay cambios. El botón **Refrescar** en la interfaz además permite consultar la API en vivo de forma manual.
- **Apps curadas incluidas (6):**
  - **TuningPulse** (`Patoma89/tunigpulse`) — Optimizador Hardware-Aware, Laboratorio Pro & BIOS, Benchmark v3 y diagnóstico de red integrado (NetPulse).
  - **MediaPulse** (`Patoma89/mediapulse`) — Conversor de video y audio local-first con FFmpeg y aceleración GPU.
  - **ErasePulse** (`Patoma89/erasepulse`) — Desinstalador limpio, forense y 100% reversible para Windows con Sibling Publisher Guard y Cazador de Sobras.
  - **TaskPulse** (`Patoma89/taskpulse`) — Monitor de sistema y administrador de tareas nativo para Windows en Rust + GPUI (0% telemetría, licencia MIT).
  - **SteamScope** (`Patoma89/SteamScope`) — Monitor de precios Steam en USD/ARS con Watchlist y Changuito.
  - **TarkovScope (TTC)** (`Patoma89/TarkovScope`) — Tactical Tarkov Companion con Spawns LIVE, Bosses & Enemies v3.0, Icebreaker/Terminal y Gunsmith Studio.

## Cómo publicarlo en `https://patoma89.github.io/`

1. Creá un repositorio público en GitHub llamado exactamente **`Patoma89.github.io`**.
2. Inicializá git en esta carpeta y subí los archivos a la rama `main`:

```powershell
git init
git add .
git commit -m "feat: Patoma89 App Center"
git branch -M main
git remote add origin https://github.com/Patoma89/Patoma89.github.io.git
git push -u origin main
```

3. En **Settings → Pages** del repositorio, seleccioná **GitHub Actions** como fuente (`build_type: workflow`). En unos segundos va a quedar online en `https://patoma89.github.io/`.

## Cómo se actualiza cuando creás un repo o release nueva

El workflow de GitHub Actions sincroniza automáticamente tus repos públicos y sus últimas releases cada 30 minutos (también podés dispararlo manualmente desde la pestaña **Actions**):

- Cualquier **release nueva** en tus repos existentes actualiza versión, fecha, changelog y botones de descarga automáticamente en `catalog.json` sin que las visitas sufran límites de la API pública de GitHub (`60 req/hora` por IP).
- Cualquier **repo público nuevo** que tenga al menos **1 GitHub Release** o el topic `app-center` (o `portfolio`) aparece **automáticamente** en el App Center sin tocar código.
- Los repos listados en `EXCLUDED_REPOS` (`netpulse`, `Patoma89.github.io`, `Patoma89`) en `index.html` y `scripts/generate-catalog.mjs` permanecen ocultos.
- Si además querés darle un ícono SVG propio, vista previa personalizada o descripción curada a una app nueva, podés agregarla en el array `APPS_CONFIG` de `index.html`.
