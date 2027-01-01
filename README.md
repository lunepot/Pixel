# Pixel

Original music-streaming web app. Mobile-first (393px), with a centered phone frame on desktop.

Pixel is **not** a copy of any commercial music service. The catalog, artists, artwork, lyrics, and audio are original or procedurally generated.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Audio

All playback is generated in the browser with the Web Audio API (oscillators, filtered noise, envelopes). No third-party recordings are bundled. See [AUDIO.md](./AUDIO.md).

## Tab bar

The bottom capsule uses the fluid lens-pill physics from the project owner's tab-bar script (`js/tabbar.js`).

## State

Profile, shelf, favorites, playlists, player prefs, and alert switches persist in `localStorage` under `pixel.v1`.
