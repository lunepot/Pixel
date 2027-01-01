# Pixel checklist

Verification method: headless Google Chrome at **393×852**. Items marked `[x]` were exercised in that browser. Items marked `[ ]` were not fully verified.

Audio: every track is synthesized in-browser with the Web Audio API (`js/audio.js`). No third-party recordings.

## Shell and chrome

- [x] Splash screen shows Pixel mark, then hides — verified after load
- [x] Mobile-first 393px layout — all screenshots taken at 393px
- [x] Desktop centered phone frame — screenshot at 1200×900
- [x] Flat palette, system-ui type, shared radii/spacing — visual check on Home, Shelf, Find, Now Playing
- [x] Round floating top-corner buttons — Home bell/account, detail back/more
- [x] Large title on tab roots — Home, Fresh, Air, Shelf, Find
- [x] Large title collapses to inline title after scroll — Home scrollTop 80
- [x] Push/back navigation with back button — station, album, artist, library subsections
- [x] Original SVG icon set — tab bar, player, menus
- [x] Generated SVG artwork, no photos of real artists — Home, album, artist, playlist tiles
- [x] Fictional catalog only — Mira Solen, Kite Harbor, etc.

## Tab bar and mini player

- [x] User fluid lens-pill tab bar integrated (`js/tabbar.js`) — Home/Fresh/Air/Shelf
- [x] Tab labels: Home, Fresh, Air, Shelf
- [x] Separate Find button
- [x] Tab click switches roots
- [x] Tab drag across the capsule changes tab — dragged to Air
- [x] Mini player pill sits above the tab bar after play
- [x] Mini play/pause and next
- [x] Mini player opens Now Playing
- [x] Mini progress bar advances

## Home / Fresh / Air / Shelf / Find

- [x] Home hero, Keep spinning, Made for your shelf, Fresh tiles, recap card
- [x] Fresh new albums grid and Just landed tracks
- [x] Air station grid
- [x] Station detail + Go live
- [x] Shelf profile row and subsection links
- [x] Find empty state with browse category tiles
- [x] Live search filters artists, albums, tracks — query “mira”
- [x] Category detail page lists tracks

## Detail pages

- [x] Album page: art, play, save toggle, share, more, track list
- [x] Artist page: bio, play, follow toggle Follow → Following
- [x] Playlist page: play, edit for user playlists
- [x] Add album to shelf / remove — Saved ↔ Add

## Library

- [x] Playlists grid
- [x] Grid/list toggle
- [x] Sort menu (title/artist/recent)
- [x] Create playlist
- [x] Rename playlist
- [x] Delete playlist from more menu
- [x] Artists subsection
- [x] Albums subsection
- [x] Tracks subsection
- [x] Saved/downloaded subsection
- [x] Favorite toggle on a track
- [x] Add track to a user playlist
- [x] Save track offline

## Player

- [x] Procedural playback starts from a track tap
- [x] Now Playing: art, title, artist, times, transport
- [x] Play/pause
- [x] Next and previous
- [x] Scrubber seek — input event moved 0:00 → 0:14 on a 0:28 track
- [x] Shuffle toggle persists
- [x] Repeat cycles and persists
- [x] Volume slider persists
- [x] Favorite on Now Playing
- [x] Words/lyrics view with original placeholder lines
- [x] Up Next queue view
- [x] Queue row jumps to that track
- [x] Output-device sheet
- [ ] Lyric line highlight advancing with playback time — first line highlight seen; timed advance not asserted
- [ ] Play-next insertion order — action ran, exact queue order not asserted

## Sheets, menus, profile

- [x] Expanding glass sheet/menu from the tapped control — device, more, account, sort, alerts
- [x] Sheet closes back toward the source control
- [x] `prefers-reduced-motion` still opens account sheet without relying on the spring
- [x] Account sheet: profile, edit, notes
- [x] Alerts sheet
- [x] Share sheet opens
- [ ] Share “Copy Pixel link” clipboard write — sheet opens; clipboard success not asserted in headless Chrome
- [x] Context/more menu on album and tracks
- [x] Profile page for Renna Cole
- [x] Edit profile: name, handle, follow policy, activity toggle
- [x] Photo picker writes a data URL to localStorage
- [x] Shared playlist select controls present; reorder down swapped Night Grid / Sunday Tiles
- [x] Delete profile confirmation, cancel, confirm, restore
- [x] Notes & alerts toggles persist
- [x] localStorage key `pixel.v1` written

## Recap

- [x] Recap hub
- [x] Year recap page
- [x] Month recap page
- [x] Story-style recap with progress and next/close

## Persistence and delivery

- [x] Static files only, no bundler required
- [x] GitHub Actions Pages workflow present at `.github/workflows/pages.yml`
- [ ] GitHub Pages site live — `main` and `gh-pages` are pushed, but enabling Pages returned 403 Resource not accessible by integration; `https://lunepot.github.io/Pixel/` still 404
- [x] Out of scope left out: car integration, smartwatch/widgets

## Counts

- Done and verified: 79
- Still to do / not fully verified: 4
