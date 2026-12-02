# Patoma89 App Center

Centro de aplicaciones web para el portafolio de **[@Patoma89](https://github.com/Patoma89)** (`Suite Pulse` & `Suite Scope` para Windows x64).

- **100% estático y 0% telemetría:** un único `index.html` sin dependencias externas ni trackers.
- **Sincronización automática con GitHub:** consulta la API pública de GitHub (`users/Patoma89` y `/releases` de cada repo) con caché local de 15 minutos y respaldo offline integrado.
- **Apps incluidas:**
  - **TuningPulse** (`Patoma89/tunigpulse`) — Optimizador Hardware-Aware, Benchmark v3 y diagnóstico de red integrado (NetPulse).
  - **MediaPulse** (`Patoma89/mediapulse`) — Conversor de video y audio local-first con FFmpeg y aceleración GPU.
  - **SteamScope** (`Patoma89/SteamScope`) — Monitor de precios Steam en USD/ARS con Watchlist y Changuito.
  - **TarkovScope (TTC)** (`Patoma89/TarkovScope`) — Tactical Tarkov Companion con Spawns LIVE y Gunsmith Studio.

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

3. En **Settings → Pages** del repositorio, verificá que la fuente sea la rama `main` (carpeta `/ (root)`). En unos segundos va a quedar online en `https://patoma89.github.io/`.

## Cómo agregar una app nueva en el futuro

Abrí `index.html` y agregá un objeto nuevo dentro del array `APPS_CONFIG` indicando `repo` (nombre exacto del repositorio en GitHub), `name`, `suite`, `category` y la descripción/changelog base. El sitio va a tomar automáticamente las últimas releases y archivos `.exe`/`.zip` desde GitHub Releases.
