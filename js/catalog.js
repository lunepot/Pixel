/** Fictional Pixel catalog. All names, titles, and lyrics are original. */

export const artists = [
  { id: "ar-mira", name: "Mira Solen", genre: "Glow Pop", bio: "Coastal synths and late-night hooks from the fictional city of Lumen Bay." },
  { id: "ar-kite", name: "Kite Harbor", genre: "Harbor Folk", bio: "Fingerpicked stories about paper boats, night trains, and quiet docks." },
  { id: "ar-nox", name: "Nox Paloma", genre: "Velvet R&B", bio: "Low lights, brushed drums, and a voice that sits just behind the beat." },
  { id: "ar-juniper", name: "Juniper Vale", genre: "Room Acoustic", bio: "Close-mic songs written in a rented attic with one window and a kettle." },
  { id: "ar-echo", name: "Echo Marlow", genre: "Night Drive", bio: "Wide pads, dry drums, and highways that never quite reach the coast." },
  { id: "ar-sable", name: "Sable Circuit", genre: "Circuit", bio: "Pixel-step percussion and bright leads built for headphones on a tram." },
  { id: "ar-lumen", name: "Lumen Park", genre: "Soft Focus", bio: "Piano loops, tape hiss, and melodies that feel like Sunday light." },
  { id: "ar-rio", name: "Rio Calder", genre: "Pulse Pop", bio: "Clipped bass, crowd claps, and choruses meant for open windows." },
  { id: "ar-vesper", name: "Vesper Quinn", genre: "After Hours", bio: "Slow tempos, glass tones, and lyrics that arrive after midnight." },
  { id: "ar-atlas", name: "Atlas Bloom", genre: "Bloom Rock", bio: "Chiming guitars and stacked vocals from a fictional inland town." },
  { id: "ar-pollen", name: "Pollen Theory", genre: "Soft Focus", bio: "Dusty keys and field-recorded rain under unhurried drums." },
  { id: "ar-north", name: "North Arcade", genre: "Arcade", bio: "Chiptune colors with modern low end and a love of high scores." },
];

const lyricBank = [
  ["Streetlights count the quiet blocks", "I keep a spare key for the rain", "If the night forgets our names", "We will hum them back again"],
  ["Paper satellites over the bay", "Folded maps inside my coat", "Every signal finds a softer way", "When the harbor lights stay gold"],
  ["Hold the tempo like a secret", "Leave the chorus on the stair", "I am learning how to linger", "In the space between the air"],
  ["Kettle clicks, the attic answers", "Dust turns gold against the pane", "Write it down before it wanders", "Leave a window for the rain"],
  ["Mile markers blur to watercolor", "Radio low, the dash in blue", "I am driving toward a kinder weather", "With the last good song still new"],
  ["Bits of daylight in the tram glass", "Kick drum ticking like a clock", "If the city skips a measure", "We will land it on the lock"],
  ["Sunday folds across the table", "Piano dust and open shade", "Nothing urgent, nothing labeled", "Just a melody we made"],
  ["Open windows, summer voltage", "Bassline bouncing off the brick", "Call it joy without apology", "Call it loud and call it quick"],
  ["After hours the glass still rings", "Slow enough to hear the room", "I will keep the smallest things", "Like a lamp against the gloom"],
  ["Chiming strings across the valley", "Voices stacked like evening hay", "If the road forgets the valley", "We will sing it anyway"],
  ["Rain on keys and rain on linen", "Soft machines that keep the time", "Pollen drifting through the kitchen", "Every quiet note is mine"],
  ["High score glowing in the hallway", "Coin-slot courage, second try", "North arcade and morning always", "Pixel stars across the sky"],
];

function song(id, title, artistId, albumId, duration, seed, extra = {}) {
  const artist = artists.find((a) => a.id === artistId);
  const li = artists.findIndex((a) => a.id === artistId);
  return {
    id,
    title,
    artistId,
    artistName: artist.name,
    albumId,
    duration,
    seed,
    bpm: extra.bpm || 88 + (seed % 40),
    key: extra.key || seed % 12,
    mood: extra.mood || artist.genre,
    year: extra.year || 2024 + (seed % 3),
    lyrics: lyricBank[li],
    ...extra,
  };
}

export const albums = [
  { id: "al-lumen", title: "Lumen Tide", artistId: "ar-mira", year: 2026, genre: "Glow Pop", blurb: "Twelve tides of neon and salt air." },
  { id: "al-paper", title: "Paper Satellites", artistId: "ar-kite", year: 2025, genre: "Harbor Folk", blurb: "Quiet maps for night trains." },
  { id: "al-velvet", title: "Velvet Hours", artistId: "ar-nox", year: 2026, genre: "Velvet R&B", blurb: "After-dark rooms and brushed snares." },
  { id: "al-attic", title: "Attic Weather", artistId: "ar-juniper", year: 2024, genre: "Room Acoustic", blurb: "One window, one kettle, twelve songs." },
  { id: "al-dash", title: "Dash Blue", artistId: "ar-echo", year: 2025, genre: "Night Drive", blurb: "Highways that never reach the coast." },
  { id: "al-tram", title: "Tram Glass", artistId: "ar-sable", year: 2026, genre: "Circuit", blurb: "Headphones, transfers, and bright leads." },
  { id: "al-sunday", title: "Sunday Fold", artistId: "ar-lumen", year: 2025, genre: "Soft Focus", blurb: "Piano light across a wooden table." },
  { id: "al-brick", title: "Open Brick", artistId: "ar-rio", year: 2026, genre: "Pulse Pop", blurb: "Choruses built for open windows." },
  { id: "al-glass", title: "Glass After", artistId: "ar-vesper", year: 2024, genre: "After Hours", blurb: "Slow tempos and midnight lamps." },
  { id: "al-valley", title: "Valley Chime", artistId: "ar-atlas", year: 2025, genre: "Bloom Rock", blurb: "Stacked voices from an inland town." },
  { id: "al-kitchen", title: "Kitchen Rain", artistId: "ar-pollen", year: 2026, genre: "Soft Focus", blurb: "Field rain under unhurried drums." },
  { id: "al-arcade", title: "North High Score", artistId: "ar-north", year: 2025, genre: "Arcade", blurb: "Chiptune colors, modern low end." },
  { id: "al-salt", title: "Salt Circuit", artistId: "ar-mira", year: 2024, genre: "Glow Pop", blurb: "Earlier tides, sharper drums." },
  { id: "al-dock", title: "Quiet Dock", artistId: "ar-kite", year: 2026, genre: "Harbor Folk", blurb: "New folk sketches from the pier." },
];

export const songs = [
  song("s01", "Tide Count", "ar-mira", "al-lumen", 28, 11, { bpm: 104 }),
  song("s02", "Spare Key Rain", "ar-mira", "al-lumen", 26, 12, { bpm: 98 }),
  song("s03", "Lumen Names", "ar-mira", "al-lumen", 30, 13, { bpm: 110 }),
  song("s04", "Salt Circuit", "ar-mira", "al-salt", 27, 14, { bpm: 116 }),
  song("s05", "Paper Satellites", "ar-kite", "al-paper", 32, 21, { bpm: 86 }),
  song("s06", "Folded Maps", "ar-kite", "al-paper", 29, 22, { bpm: 80 }),
  song("s07", "Harbor Gold", "ar-kite", "al-dock", 31, 23, { bpm: 84 }),
  song("s08", "Quiet Dock", "ar-kite", "al-dock", 28, 24, { bpm: 78 }),
  song("s09", "Hold the Tempo", "ar-nox", "al-velvet", 30, 31, { bpm: 92 }),
  song("s10", "Chorus Stair", "ar-nox", "al-velvet", 27, 32, { bpm: 88 }),
  song("s11", "How to Linger", "ar-nox", "al-velvet", 33, 33, { bpm: 84 }),
  song("s12", "Kettle Clicks", "ar-juniper", "al-attic", 29, 41, { bpm: 76 }),
  song("s13", "Attic Pane", "ar-juniper", "al-attic", 26, 42, { bpm: 72 }),
  song("s14", "Window Rain", "ar-juniper", "al-attic", 31, 43, { bpm: 74 }),
  song("s15", "Mile Markers", "ar-echo", "al-dash", 34, 51, { bpm: 100 }),
  song("s16", "Dash in Blue", "ar-echo", "al-dash", 28, 52, { bpm: 96 }),
  song("s17", "Kinder Weather", "ar-echo", "al-dash", 30, 53, { bpm: 102 }),
  song("s18", "Tram Glass", "ar-sable", "al-tram", 25, 61, { bpm: 122 }),
  song("s19", "Transfer Clock", "ar-sable", "al-tram", 27, 62, { bpm: 128 }),
  song("s20", "Land the Lock", "ar-sable", "al-tram", 26, 63, { bpm: 118 }),
  song("s21", "Sunday Fold", "ar-lumen", "al-sunday", 32, 71, { bpm: 70 }),
  song("s22", "Open Shade", "ar-lumen", "al-sunday", 29, 72, { bpm: 68 }),
  song("s23", "Melody We Made", "ar-lumen", "al-sunday", 28, 73, { bpm: 74 }),
  song("s24", "Summer Voltage", "ar-rio", "al-brick", 24, 81, { bpm: 120 }),
  song("s25", "Open Brick", "ar-rio", "al-brick", 26, 82, { bpm: 124 }),
  song("s26", "Call It Loud", "ar-rio", "al-brick", 25, 83, { bpm: 126 }),
  song("s27", "Glass Still Rings", "ar-vesper", "al-glass", 33, 91, { bpm: 66 }),
  song("s28", "Hear the Room", "ar-vesper", "al-glass", 30, 92, { bpm: 64 }),
  song("s29", "Lamp Against Gloom", "ar-vesper", "al-glass", 31, 93, { bpm: 70 }),
  song("s30", "Valley Chime", "ar-atlas", "al-valley", 29, 101, { bpm: 108 }),
  song("s31", "Evening Hay", "ar-atlas", "al-valley", 27, 102, { bpm: 112 }),
  song("s32", "Sing It Anyway", "ar-atlas", "al-valley", 28, 103, { bpm: 106 }),
  song("s33", "Kitchen Rain", "ar-pollen", "al-kitchen", 32, 111, { bpm: 72 }),
  song("s34", "Soft Machines", "ar-pollen", "al-kitchen", 30, 112, { bpm: 76 }),
  song("s35", "Quiet Note", "ar-pollen", "al-kitchen", 28, 113, { bpm: 70 }),
  song("s36", "Hallway Score", "ar-north", "al-arcade", 24, 121, { bpm: 132 }),
  song("s37", "Coin-Slot Courage", "ar-north", "al-arcade", 26, 122, { bpm: 128 }),
  song("s38", "Pixel Stars", "ar-north", "al-arcade", 25, 123, { bpm: 136 }),
];

export const playlists = [
  { id: "pl-night", title: "Night Grid", curator: "Pixel", blurb: "Low lights for the last tram.", songIds: ["s09", "s15", "s27", "s11", "s16", "s28"] },
  { id: "pl-voltage", title: "Soft Voltage", curator: "Pixel", blurb: "Warm current, unhurried pulse.", songIds: ["s21", "s02", "s33", "s22", "s13"] },
  { id: "pl-sunday", title: "Sunday Tiles", curator: "Pixel", blurb: "Slow rooms and open shade.", songIds: ["s21", "s12", "s23", "s35", "s06"] },
  { id: "pl-commute", title: "Commute Glow", curator: "Pixel", blurb: "Headphones on, city in motion.", songIds: ["s18", "s24", "s01", "s19", "s36", "s25"] },
  { id: "pl-focus", title: "Deep Focus Tiles", curator: "Pixel", blurb: "Steady patterns for long desks.", songIds: ["s33", "s34", "s22", "s14", "s08"] },
  { id: "pl-arcade", title: "High Score Hour", curator: "Pixel", blurb: "Bright leads and second tries.", songIds: ["s36", "s37", "s38", "s20", "s04"] },
];

export const categories = [
  { id: "cat-pulse", title: "Pulse Pop", color: "#6C4DFF", songIds: ["s24", "s25", "s26", "s01", "s03"] },
  { id: "cat-drive", title: "Night Drive", color: "#1F6FEB", songIds: ["s15", "s16", "s17", "s27"] },
  { id: "cat-soft", title: "Soft Focus", color: "#0E9F8E", songIds: ["s21", "s22", "s33", "s34", "s13"] },
  { id: "cat-circuit", title: "Circuit", color: "#E23D6A", songIds: ["s18", "s19", "s20", "s36"] },
  { id: "cat-room", title: "Room Acoustic", color: "#C9842A", songIds: ["s12", "s13", "s14", "s05", "s06"] },
  { id: "cat-after", title: "After Hours", color: "#3D348B", songIds: ["s09", "s10", "s27", "s28", "s11"] },
  { id: "cat-folk", title: "Harbor Folk", color: "#2A9D8F", songIds: ["s05", "s06", "s07", "s08"] },
  { id: "cat-arcade", title: "Arcade", color: "#F0A202", songIds: ["s36", "s37", "s38", "s04"] },
];

export const stations = [
  { id: "st-one", title: "Pixel One", blurb: "The main current. A little of everything.", songIds: songs.map((s) => s.id) },
  { id: "st-night", title: "Night Frequency", blurb: "Velvet hours and dash-blue highways.", songIds: ["s09", "s10", "s11", "s15", "s16", "s27", "s28", "s29"] },
  { id: "st-harbor", title: "Harbor Air", blurb: "Folk docks and paper satellites.", songIds: ["s05", "s06", "s07", "s08", "s12", "s14"] },
  { id: "st-focus", title: "Focus Beam", blurb: "Soft machines for long desks.", songIds: ["s21", "s22", "s23", "s33", "s34", "s35"] },
  { id: "st-glow", title: "Afterglow", blurb: "Pulse pop until the windows close.", songIds: ["s01", "s02", "s03", "s24", "s25", "s26", "s18"] },
  { id: "st-arcade", title: "Arcade Loop", blurb: "High scores and circuit transfers.", songIds: ["s18", "s19", "s20", "s36", "s37", "s38"] },
];

export const recaps = {
  year: {
    id: "2026",
    title: "Your 2026 tiles",
    minutes: 18420,
    topSongIds: ["s01", "s18", "s21", "s09", "s36"],
    topArtistIds: ["ar-mira", "ar-sable", "ar-lumen"],
    topGenre: "Glow Pop",
    streak: 46,
  },
  months: [
    { id: "2026-12", title: "December tiles", minutes: 1620, topSongIds: ["s21", "s12", "s33"], note: "Soft rooms and kitchen rain." },
    { id: "2026-11", title: "November tiles", minutes: 1488, topSongIds: ["s15", "s16", "s09"], note: "Night drives after the clocks changed." },
    { id: "2026-10", title: "October tiles", minutes: 1710, topSongIds: ["s36", "s18", "s24"], note: "Arcade loops on the commute." },
  ],
};

export function artistById(id) { return artists.find((a) => a.id === id); }
export function albumById(id) { return albums.find((a) => a.id === id); }
export function songById(id) { return songs.find((s) => s.id === id); }
export function playlistById(id) { return playlists.find((p) => p.id === id); }
export function categoryById(id) { return categories.find((c) => c.id === id); }
export function stationById(id) { return stations.find((s) => s.id === id); }
export function songsForAlbum(albumId) { return songs.filter((s) => s.albumId === albumId); }
export function songsForArtist(artistId) { return songs.filter((s) => s.artistId === artistId); }
export function albumsForArtist(artistId) { return albums.filter((a) => a.artistId === artistId); }
export function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
export function searchCatalog(q) {
  const n = q.trim().toLowerCase();
  if (!n) return { songs: [], albums: [], artists: [], playlists: [] };
  return {
    songs: songs.filter((s) => `${s.title} ${s.artistName} ${s.mood}`.toLowerCase().includes(n)),
    albums: albums.filter((a) => `${a.title} ${artistById(a.artistId).name} ${a.genre}`.toLowerCase().includes(n)),
    artists: artists.filter((a) => `${a.name} ${a.genre}`.toLowerCase().includes(n)),
    playlists: playlists.filter((p) => `${p.title} ${p.blurb}`.toLowerCase().includes(n)),
  };
}
