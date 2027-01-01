# Pixel audio sources

Pixel does **not** ship recorded music.

Every track is synthesized at playback time by `js/audio.js` using the Web Audio API:

- sine / saw / triangle / square oscillators for kick, bass, chords, and melody
- short noise buffers for snare and hats
- per-track seed, tempo, and key from the fictional catalog

This keeps the GitHub Pages build fully static and avoids copyrighted audio.

Lyrics shown in the Words view are original placeholder lines written for this app.
