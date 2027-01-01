const KEY = "pixel.v1";

const defaults = () => ({
  profile: {
    name: "Renna Cole",
    username: "@renna.cole",
    photo: "",
    followPolicy: "everyone",
    sharedPlaylistIds: ["pl-night", "pl-sunday"],
    listeningActivity: true,
    deleted: false,
  },
  library: {
    songs: ["s01", "s09", "s18", "s21", "s24"],
    albums: ["al-lumen", "al-tram", "al-sunday"],
    artists: ["ar-mira", "ar-sable", "ar-lumen"],
    playlists: ["pl-night", "pl-sunday", "pl-commute"],
    downloaded: ["s01", "s21"],
  },
  favorites: ["s01", "s21"],
  userPlaylists: [
    { id: "up-late", title: "Late Tiles", songIds: ["s27", "s11", "s16"], updatedAt: Date.now() - 86400000 },
    { id: "up-desk", title: "Desk Current", songIds: ["s33", "s22", "s34"], updatedAt: Date.now() - 3600000 },
  ],
  notifications: {
    freshDrops: true,
    artistNotes: true,
    recapReady: true,
    airAlerts: false,
  },
  recents: ["s01", "s18", "s21"],
  player: { volume: 0.8, shuffle: false, repeat: "off" },
  shelfView: "grid",
  shelfSort: "title",
});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults();
    const parsed = JSON.parse(raw);
    return { ...defaults(), ...parsed, profile: { ...defaults().profile, ...parsed.profile }, library: { ...defaults().library, ...parsed.library }, notifications: { ...defaults().notifications, ...parsed.notifications } };
  } catch {
    return defaults();
  }
}

export const store = {
  data: load(),
  save() {
    localStorage.setItem(KEY, JSON.stringify(this.data));
  },
  reset() {
    this.data = defaults();
    this.save();
  },
};

export function persist() {
  store.save();
}
