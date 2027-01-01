import { icons, icon } from "./icons.js";
import {
  artists, albums, songs, playlists, categories, stations, recaps,
  artistById, albumById, songById, playlistById, categoryById, stationById,
  songsForAlbum, songsForArtist, albumsForArtist, formatTime, searchCatalog,
} from "./catalog.js";
import { coverSvg, avatarSvg, splashMark } from "./art.js";
import { store, persist } from "./store.js";
import { PixelEngine } from "./audio.js";
import { openGlass, closeGlass, toast } from "./glass.js";

const TABS = ["home", "fresh", "air", "shelf"];
const TAB_LABELS = { home: "Home", fresh: "Fresh", air: "Air", shelf: "Shelf" };
const engine = new PixelEngine();

const ui = {
  tab: "home",
  stacks: { home: [{ name: "home" }], fresh: [{ name: "fresh" }], air: [{ name: "air" }], shelf: [{ name: "shelf" }], find: [{ name: "find" }] },
  findMode: false,
  query: "",
  queue: [],
  qIndex: 0,
  nowOpen: false,
  storyStep: 0,
};

const $ = (id) => document.getElementById(id);
const view = $("view");

function currentStack() { return ui.findMode ? ui.stacks.find : ui.stacks[ui.tab]; }
function currentRoute() { return currentStack()[currentStack().length - 1]; }
function currentSong() { return ui.queue[ui.qIndex] ? songById(ui.queue[ui.qIndex]) : null; }

function allPlaylists() {
  return [
    ...playlists.map((p) => ({ ...p, curated: true })),
    ...store.data.userPlaylists.map((p) => ({ ...p, curator: store.data.profile.name, curated: false, blurb: `${p.songIds.length} tracks` })),
  ];
}
function playlistAny(id) { return allPlaylists().find((p) => p.id === id); }

function art(id, title, cls = "art") {
  return `<div class="${cls}">${coverSvg(id, title)}</div>`;
}

function fillTabIcons() {
  document.querySelectorAll(".mob-tab").forEach((btn) => {
    const t = btn.dataset.tab;
    const ic = t === "home" ? "home" : t === "fresh" ? "fresh" : t === "air" ? "air" : "shelf";
    btn.innerHTML = `${icon(ic)}<span>${TAB_LABELS[t]}</span>`;
  });
  $("searchFab").innerHTML = icon("find");
  $("btnBack").innerHTML = icon("back");
  $("miniPlay").innerHTML = icon("play");
  $("miniNext").innerHTML = icon("next");
  $("splashMark").innerHTML = splashMark();
}

function setTopActions(html) { $("topActions").innerHTML = html; }

function navigate(route, { replace = false, push = true } = {}) {
  const stack = currentStack();
  if (replace) stack[stack.length - 1] = route;
  else if (push) stack.push(route);
  render(push ? "push" : "pop");
}

function back() {
  const stack = currentStack();
  if (stack.length > 1) {
    stack.pop();
    render("pop");
  } else if (ui.findMode) {
    ui.findMode = false;
    $("searchFab").classList.remove("on");
    render("pop");
  }
}

function switchTab(idx) {
  ui.findMode = false;
  $("searchFab").classList.remove("on");
  ui.tab = TABS[idx];
  render("tab");
}

function titleFor(route) {
  const map = {
    home: "Home", fresh: "Fresh", air: "Air", shelf: "Shelf", find: "Find",
    playlists: "Playlists", artists: "Artists", albums: "Albums", songs: "Tracks", saved: "Saved",
    profile: "Profile", editProfile: "Edit profile", recap: "Recap", settings: "Notes",
    album: albumById(route.id)?.title, artist: artistById(route.id)?.name,
    playlist: playlistAny(route.id)?.title, category: categoryById(route.id)?.title,
    station: stationById(route.id)?.title, month: recaps.months.find((m) => m.id === route.id)?.title,
  };
  return map[route.name] || "Pixel";
}

function render(anim) {
  const route = currentRoute();
  const stack = currentStack();
  $("btnBack").hidden = stack.length === 1 && !ui.findMode;
  $("inlineTitle").textContent = titleFor(route);
  view.classList.remove("push-in", "pop-in");
  if (anim === "push") view.classList.add("push-in");
  if (anim === "pop") view.classList.add("pop-in");
  view.innerHTML = pageHtml(route);
  bindView();
  view.scrollTop = 0;
  updateChrome();
  if (window.__pixelTabs && !ui.findMode) window.__pixelTabs.setActive(TABS.indexOf(ui.tab));
}

function pageHtml(route) {
  switch (route.name) {
    case "home": return homePage();
    case "fresh": return freshPage();
    case "air": return airPage();
    case "shelf": return shelfPage();
    case "find": return findPage();
    case "album": return albumPage(route.id);
    case "artist": return artistPage(route.id);
    case "playlist": return playlistPage(route.id);
    case "category": return categoryPage(route.id);
    case "station": return stationPage(route.id);
    case "playlists": return libraryList("playlists");
    case "artists": return libraryList("artists");
    case "albums": return libraryList("albums");
    case "songs": return libraryList("songs");
    case "saved": return libraryList("saved");
    case "profile": return profilePage();
    case "editProfile": return editProfilePage();
    case "recap": return recapPage();
    case "year": return yearPage();
    case "month": return monthPage(route.id);
    case "settings": return settingsPage();
    default: return `<div class="empty">Missing page</div>`;
  }
}

function homePage() {
  const recent = store.data.recents.map(songById).filter(Boolean);
  return `
    <h1 class="large-title">Home</h1>
    <button class="hero-card" data-go="playlist:pl-commute">
      ${art("pl-commute", "Commute Glow")}
      <div><div class="small muted">Today’s current</div><h3>Commute Glow</h3><p class="muted small">Headphones on, city in motion.</p></div>
    </button>
    <div class="section-h"><h2>Keep spinning</h2></div>
    <div class="carousel">${recent.map(tileSong).join("") || `<div class="muted">Play something to fill this row.</div>`}</div>
    <div class="section-h"><h2>Made for your shelf</h2><button data-go="playlists">See all</button></div>
    <div class="carousel">${playlists.map(tilePlaylist).join("")}</div>
    <div class="section-h"><h2>Fresh tiles</h2><button data-tabjump="fresh">Fresh</button></div>
    <div class="carousel">${albums.slice(0, 8).map(tileAlbum).join("")}</div>
    <div class="section-h"><h2>Year in tiles</h2><button data-go="recap">Open</button></div>
    <button class="list-card" data-go="recap" style="padding:16px;width:100%;text-align:left">
      <strong>2026 recap is ready</strong>
      <div class="muted small">Minutes, streaks, and a short story.</div>
    </button>`;
}

function freshPage() {
  return `
    <h1 class="large-title">Fresh</h1>
    <p class="muted">New fictional releases, tiled this week.</p>
    <div class="section-h"><h2>New albums</h2></div>
    <div class="grid-2">${albums.filter((a) => a.year === 2026).map((a) => `
      <button class="tile" data-go="album:${a.id}" style="width:auto">${art(a.id, a.title)}<strong>${a.title}</strong><span>${artistById(a.artistId).name}</span></button>`).join("")}</div>
    <div class="section-h"><h2>Just landed</h2></div>
    ${songs.filter((s) => s.year === 2026).map(songRow).join("")}`;
}

function airPage() {
  return `
    <h1 class="large-title">Air</h1>
    <p class="muted">Live-feeling stations from the Pixel catalog.</p>
    <div class="grid-2" style="margin-top:12px">${stations.map((s) => `
      <button class="station" data-go="station:${s.id}" style="padding:12px;text-align:left">
        ${art(s.id, s.title)}<strong style="display:block;margin-top:8px">${s.title}</strong>
        <span class="muted small">${s.blurb}</span>
      </button>`).join("")}</div>`;
}

function shelfPage() {
  const p = store.data.profile;
  return `
    <h1 class="large-title">Shelf</h1>
    <button class="row" data-go="profile" style="grid-template-columns:48px 1fr auto">
      <div class="art round">${p.photo ? `<img src="${p.photo}" alt="" style="width:100%;height:100%;object-fit:cover">` : avatarSvg(p.username)}</div>
      <div><div class="t">${p.deleted ? "Profile removed" : p.name}</div><div class="s">${p.deleted ? "Create a new profile from edit" : p.username}</div></div>
      ${icon("chevron")}
    </button>
    <div class="shelf-nav">
      <button class="shelf-link" data-go="playlists"><span>Playlists</span>${icon("chevron")}</button>
      <button class="shelf-link" data-go="artists"><span>Artists</span>${icon("chevron")}</button>
      <button class="shelf-link" data-go="albums"><span>Albums</span>${icon("chevron")}</button>
      <button class="shelf-link" data-go="songs"><span>Tracks</span>${icon("chevron")}</button>
      <button class="shelf-link" data-go="saved"><span>Saved</span>${icon("chevron")}</button>
      <button class="shelf-link" data-go="recap"><span>Recap</span>${icon("chevron")}</button>
      <button class="shelf-link" data-go="settings"><span>Notes & alerts</span>${icon("chevron")}</button>
    </div>
    <div class="section-h"><h2>Recently added</h2></div>
    ${store.data.library.albums.map(albumById).filter(Boolean).map((a) => songlessAlbumRow(a)).join("")}`;
}

function findPage() {
  const q = ui.query;
  const res = searchCatalog(q);
  return `
    <h1 class="large-title">Find</h1>
    <label class="search-box">${icon("find")}<input id="findInput" type="search" placeholder="Tracks, albums, artists, playlists" value="${q.replace(/"/g, "&quot;")}"></label>
    ${q ? resultsHtml(res) : `
      <div class="section-h"><h2>Browse tiles</h2></div>
      <div class="grid-2">${categories.map((c) => `<button class="cat-tile" style="background:${c.color}" data-go="category:${c.id}">${c.title}</button>`).join("")}</div>`}`;
}

function resultsHtml(res) {
  const empty = !res.songs.length && !res.albums.length && !res.artists.length && !res.playlists.length;
  if (empty) return `<div class="empty">No tiles match that search.</div>`;
  return `
    ${res.artists.length ? `<div class="section-h"><h2>Artists</h2></div>${res.artists.map((a) => `<button class="row" data-go="artist:${a.id}" style="grid-template-columns:48px 1fr"><div class="art round">${avatarSvg(a.id)}</div><div><div class="t">${a.name}</div><div class="s">${a.genre}</div></div></button>`).join("")}` : ""}
    ${res.albums.length ? `<div class="section-h"><h2>Albums</h2></div>${res.albums.map(songlessAlbumRow).join("")}` : ""}
    ${res.playlists.length ? `<div class="section-h"><h2>Playlists</h2></div>${res.playlists.map((p) => `<button class="row" data-go="playlist:${p.id}" style="grid-template-columns:48px 1fr">${art(p.id, p.title)}<div><div class="t">${p.title}</div><div class="s">${p.blurb}</div></div></button>`).join("")}` : ""}
    ${res.songs.length ? `<div class="section-h"><h2>Tracks</h2></div>${res.songs.map(songRow).join("")}` : ""}`;
}

function albumPage(id) {
  const al = albumById(id);
  const ar = artistById(al.artistId);
  const list = songsForAlbum(id);
  const saved = store.data.library.albums.includes(id);
  return `
    <div class="detail-hero">${art(al.id, al.title)}<h1>${al.title}</h1>
      <button class="muted" data-go="artist:${ar.id}">${ar.name} · ${al.year}</button>
      <p class="muted small">${al.blurb}</p></div>
    <div class="actions">
      <button class="pill" data-playalbum="${id}">${icon("play")} Play</button>
      <button class="pill ghost" data-togglealbum="${id}">${saved ? "Saved" : "Add"}</button>
      <button class="round-btn" data-share="album:${id}">${icon("share")}</button>
      <button class="round-btn" data-more="album:${id}">${icon("more")}</button>
    </div>
    ${list.map(songRow).join("")}`;
}

function artistPage(id) {
  const ar = artistById(id);
  const saved = store.data.library.artists.includes(id);
  return `
    <div class="detail-hero"><div class="art round" style="width:140px">${avatarSvg(ar.id)}</div>
      <h1>${ar.name}</h1><p class="muted">${ar.genre}</p><p class="small muted">${ar.bio}</p></div>
    <div class="actions">
      <button class="pill" data-playartist="${id}">${icon("play")} Play</button>
      <button class="pill ghost" data-toggleartist="${id}">${saved ? "Following" : "Follow"}</button>
    </div>
    <div class="section-h"><h2>Albums</h2></div>
    <div class="carousel">${albumsForArtist(id).map(tileAlbum).join("")}</div>
    <div class="section-h"><h2>Tracks</h2></div>
    ${songsForArtist(id).map(songRow).join("")}`;
}

function playlistPage(id) {
  const pl = playlistAny(id);
  if (!pl) return `<div class="empty">Playlist missing</div>`;
  const list = pl.songIds.map(songById).filter(Boolean);
  return `
    <div class="detail-hero">${art(pl.id, pl.title)}<h1>${pl.title}</h1>
      <p class="muted">${pl.curator} · ${list.length} tracks</p><p class="small muted">${pl.blurb || ""}</p></div>
    <div class="actions">
      <button class="pill" data-playplaylist="${id}">${icon("play")} Play</button>
      ${pl.curated ? `<button class="pill ghost" data-toggleplaylist="${id}">${store.data.library.playlists.includes(id) ? "Saved" : "Add"}</button>` : `<button class="pill ghost" data-editplaylist="${id}">Edit</button>`}
      <button class="round-btn" data-share="playlist:${id}">${icon("share")}</button>
      <button class="round-btn" data-more="playlist:${id}">${icon("more")}</button>
    </div>
    ${list.map(songRow).join("") || `<div class="empty">No tracks yet.</div>`}`;
}

function categoryPage(id) {
  const c = categoryById(id);
  return `<h1 class="large-title">${c.title}</h1>${c.songIds.map(songById).map(songRow).join("")}`;
}

function stationPage(id) {
  const s = stationById(id);
  return `
    <div class="detail-hero">${art(s.id, s.title)}<h1>${s.title}</h1><p class="muted">${s.blurb}</p></div>
    <div class="actions"><button class="pill" data-playstation="${id}">${icon("play")} Go live</button></div>
    ${s.songIds.map(songById).map(songRow).join("")}`;
}

function libraryList(kind) {
  const viewMode = store.data.shelfView;
  const sort = store.data.shelfSort;
  let items = [];
  if (kind === "playlists") items = allPlaylists().filter((p) => !p.curated || store.data.library.playlists.includes(p.id) || store.data.userPlaylists.find((u) => u.id === p.id));
  if (kind === "artists") items = store.data.library.artists.map(artistById).filter(Boolean);
  if (kind === "albums") items = store.data.library.albums.map(albumById).filter(Boolean);
  if (kind === "songs") items = store.data.library.songs.map(songById).filter(Boolean);
  if (kind === "saved") items = store.data.library.downloaded.map(songById).filter(Boolean);
  items = sortItems(items, kind, sort);
  const tools = `<div class="chip-row">
      <button class="chip ${viewMode === "grid" ? "on" : ""}" data-view="grid">${icon("grid")} Grid</button>
      <button class="chip ${viewMode === "list" ? "on" : ""}" data-view="list">${icon("list")} List</button>
      <button class="chip" id="sortBtn">${icon("sort")} Sort</button>
      ${kind === "playlists" ? `<button class="chip" id="newPlaylistBtn">${icon("plus")} New</button>` : ""}
    </div>`;
  if (!items.length) return `<h1 class="large-title">${titleFor({ name: kind })}</h1>${tools}<div class="empty">Nothing on this shelf yet.</div>`;
  if (kind === "songs" || kind === "saved" || viewMode === "list") {
    return `<h1 class="large-title">${titleFor({ name: kind })}</h1>${tools}${items.map((it) => listRow(kind, it)).join("")}`;
  }
  return `<h1 class="large-title">${titleFor({ name: kind })}</h1>${tools}<div class="grid-2">${items.map((it) => gridCard(kind, it)).join("")}</div>`;
}

function sortItems(items, kind, sort) {
  const copy = [...items];
  copy.sort((a, b) => {
    if (sort === "artist") return String(a.artistName || a.name || a.curator || "").localeCompare(b.artistName || b.name || b.curator || "");
    if (sort === "recent") return (b.updatedAt || b.year || 0) - (a.updatedAt || a.year || 0);
    return String(a.title || a.name).localeCompare(b.title || b.name);
  });
  return copy;
}

function listRow(kind, it) {
  if (kind === "songs" || kind === "saved") return songRow(it);
  if (kind === "artists") return `<button class="row" data-go="artist:${it.id}" style="grid-template-columns:48px 1fr"><div class="art round">${avatarSvg(it.id)}</div><div><div class="t">${it.name}</div><div class="s">${it.genre}</div></div></button>`;
  if (kind === "albums") return songlessAlbumRow(it);
  return `<button class="row" data-go="playlist:${it.id}" style="grid-template-columns:48px 1fr">${art(it.id, it.title)}<div><div class="t">${it.title}</div><div class="s">${it.curator}</div></div></button>`;
}
function gridCard(kind, it) {
  if (kind === "artists") return `<button class="tile" data-go="artist:${it.id}" style="width:auto"><div class="art round">${avatarSvg(it.id)}</div><strong>${it.name}</strong><span>${it.genre}</span></button>`;
  if (kind === "albums") return tileAlbum(it).replace('class="tile"', 'class="tile" style="width:auto"');
  return tilePlaylist(it).replace('class="tile"', 'class="tile" style="width:auto"');
}

function profilePage() {
  const p = store.data.profile;
  if (p.deleted) return `<h1 class="large-title">Profile</h1><div class="empty">This profile was deleted.</div><button class="pill" id="restoreProfile">Restore demo profile</button>`;
  const shared = p.sharedPlaylistIds.map(playlistAny).filter(Boolean);
  return `
    <div class="profile-hero">
      <div class="art round">${p.photo ? `<img src="${p.photo}" alt="" style="width:100%;height:100%;object-fit:cover">` : avatarSvg(p.username)}</div>
      <h1 class="large-title" style="margin:0">${p.name}</h1>
      <div class="muted">${p.username}</div>
    </div>
    <div class="actions"><button class="pill" data-go="editProfile">Edit profile</button><button class="pill ghost" id="accountBtn">Account</button></div>
    <p class="muted small">Listening activity is ${p.listeningActivity ? "visible" : "hidden"}. Follow policy: ${p.followPolicy === "everyone" ? "anyone" : "people you approve"}.</p>
    <div class="section-h"><h2>Shared playlists</h2></div>
    ${shared.map((pl) => `<button class="row" data-go="playlist:${pl.id}" style="grid-template-columns:48px 1fr">${art(pl.id, pl.title)}<div><div class="t">${pl.title}</div><div class="s">Updated recently</div></div></button>`).join("") || `<div class="empty">No shared playlists.</div>`}`;
}

function editProfilePage() {
  const p = store.data.profile;
  const shared = p.sharedPlaylistIds.map(playlistAny).filter(Boolean);
  return `
    <h1 class="large-title">Edit profile</h1>
    <div class="profile-hero">
      <button class="art round" id="photoBtn" style="width:108px">${p.photo ? `<img src="${p.photo}" alt="" style="width:100%;height:100%;object-fit:cover">` : avatarSvg(p.username)}</button>
      <div class="small muted">Tap to choose a photo</div>
    </div>
    <label class="form-row"><span>Name</span><input id="editName" value="${p.name}"></label>
    <label class="form-row"><span>Handle</span><input id="editUser" value="${p.username}"></label>
    <p class="muted small">Your photo, name, and handle can appear on Pixel and in local search.</p>
    <div class="section-h"><h2>Who can follow your activity</h2></div>
    <button class="menu-item" data-follow="everyone"><span>Anyone</span>${p.followPolicy === "everyone" ? icon("check") : ""}</button>
    <button class="menu-item" data-follow="approved"><span>People you approve</span>${p.followPolicy === "approved" ? icon("check") : ""}</button>
    <div class="section-h"><h2>Listening activity</h2></div>
    <button class="set-row" id="activityToggle"><span>Share what you play</span><span class="toggle ${p.listeningActivity ? "on" : ""}"><i></i></span></button>
    <div class="section-h"><h2>Shared playlists</h2></div>
    <p class="muted small">Selected playlists appear on your profile. Use the arrows to reorder.</p>
    ${allPlaylists().map((pl) => {
      const on = p.sharedPlaylistIds.includes(pl.id);
      const idx = p.sharedPlaylistIds.indexOf(pl.id);
      return `<div class="row" style="grid-template-columns:28px 48px 1fr auto auto">
        <button data-sharepl="${pl.id}">${on ? "✓" : "○"}</button>
        ${art(pl.id, pl.title)}<div><div class="t">${pl.title}</div></div>
        ${on ? `<button data-movepl="${pl.id}:-1">↑</button><button data-movepl="${pl.id}:1">↓</button>` : "<span></span><span></span>"}
      </div>`;
    }).join("")}
    <div class="actions"><button class="pill" id="saveProfile">Save</button></div>
    <button class="danger" id="deleteProfile" style="display:block;margin:18px auto">Delete profile</button>`;
}

function recapPage() {
  return `<h1 class="large-title">Recap</h1>
    <button class="list-card" data-go="year" style="padding:16px;width:100%;text-align:left;margin-bottom:10px"><strong>2026 year tiles</strong><div class="muted small">${recaps.year.minutes.toLocaleString()} minutes</div></button>
    ${recaps.months.map((m) => `<button class="list-card" data-go="month:${m.id}" style="padding:16px;width:100%;text-align:left;margin-bottom:10px"><strong>${m.title}</strong><div class="muted small">${m.note}</div></button>`).join("")}
    <button class="pill" id="storyBtn" style="margin-top:8px">Play story recap</button>`;
}
function yearPage() {
  const y = recaps.year;
  return `<h1 class="large-title">${y.title}</h1>
    <p>${y.minutes.toLocaleString()} minutes · ${y.streak}-day streak · top mood ${y.topGenre}</p>
    <div class="section-h"><h2>Top tracks</h2></div>${y.topSongIds.map(songById).map(songRow).join("")}
    <div class="section-h"><h2>Top artists</h2></div>${y.topArtistIds.map(artistById).map((a) => `<button class="row" data-go="artist:${a.id}" style="grid-template-columns:48px 1fr"><div class="art round">${avatarSvg(a.id)}</div><div class="t">${a.name}</div></button>`).join("")}`;
}
function monthPage(id) {
  const m = recaps.months.find((x) => x.id === id);
  return `<h1 class="large-title">${m.title}</h1><p class="muted">${m.minutes.toLocaleString()} minutes. ${m.note}</p>${m.topSongIds.map(songById).map(songRow).join("")}`;
}
function settingsPage() {
  const n = store.data.notifications;
  const row = (k, label) => `<button class="set-row" data-note="${k}"><span>${label}</span><span class="toggle ${n[k] ? "on" : ""}"><i></i></span></button>`;
  return `<h1 class="large-title">Notes & alerts</h1>
    ${row("freshDrops", "Fresh drops")}
    ${row("artistNotes", "Artist notes")}
    ${row("recapReady", "Recap ready")}
    ${row("airAlerts", "Air alerts")}
    <p class="muted small">These switches stay on this device.</p>`;
}

function tileSong(s) { return `<button class="tile" data-play="${s.id}">${art(s.id, s.title)}<strong>${s.title}</strong><span>${s.artistName}</span></button>`; }
function tileAlbum(a) { return `<button class="tile" data-go="album:${a.id}">${art(a.id, a.title)}<strong>${a.title}</strong><span>${artistById(a.artistId).name}</span></button>`; }
function tilePlaylist(p) { return `<button class="tile" data-go="playlist:${p.id}">${art(p.id, p.title)}<strong>${p.title}</strong><span>${p.curator}</span></button>`; }
function songlessAlbumRow(a) { return `<button class="row" data-go="album:${a.id}" style="grid-template-columns:48px 1fr">${art(a.id, a.title)}<div><div class="t">${a.title}</div><div class="s">${artistById(a.artistId).name}</div></div></button>`; }
function songRow(s) {
  const fav = store.data.favorites.includes(s.id);
  const playing = currentSong()?.id === s.id;
  return `<div class="row ${playing ? "playing" : ""}">
    <button data-play="${s.id}">${art(s.id, s.title)}</button>
    <button data-play="${s.id}" style="text-align:left"><div class="t">${s.title}</div><div class="s">${s.artistName}</div></button>
    <button class="icon-btn" data-fav="${s.id}" aria-label="Favorite">${fav ? icon("heartFill") : icon("heart")}</button>
    <button class="icon-btn" data-more="song:${s.id}" aria-label="More">${icon("more")}</button>
  </div>`;
}

function bindView() {
  view.querySelectorAll("[data-go]").forEach((el) => el.addEventListener("click", () => go(el.dataset.go)));
  view.querySelectorAll("[data-tabjump]").forEach((el) => el.addEventListener("click", () => switchTab(TABS.indexOf(el.dataset.tabjump))));
  view.querySelectorAll("[data-play]").forEach((el) => el.addEventListener("click", () => playSong(el.dataset.play)));
  view.querySelectorAll("[data-playalbum]").forEach((el) => el.addEventListener("click", () => playIds(songsForAlbum(el.dataset.playalbum).map((s) => s.id))));
  view.querySelectorAll("[data-playartist]").forEach((el) => el.addEventListener("click", () => playIds(songsForArtist(el.dataset.playartist).map((s) => s.id))));
  view.querySelectorAll("[data-playplaylist]").forEach((el) => el.addEventListener("click", () => playIds(playlistAny(el.dataset.playplaylist).songIds)));
  view.querySelectorAll("[data-playstation]").forEach((el) => el.addEventListener("click", () => playIds(stationById(el.dataset.playstation).songIds, true)));
  view.querySelectorAll("[data-fav]").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); toggleFav(el.dataset.fav); }));
  view.querySelectorAll("[data-more]").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); openMore(el, el.dataset.more); }));
  view.querySelectorAll("[data-share]").forEach((el) => el.addEventListener("click", () => openShare(el, el.dataset.share)));
  view.querySelectorAll("[data-togglealbum]").forEach((el) => el.addEventListener("click", () => toggleLib("albums", el.dataset.togglealbum)));
  view.querySelectorAll("[data-toggleartist]").forEach((el) => el.addEventListener("click", () => toggleLib("artists", el.dataset.toggleartist)));
  view.querySelectorAll("[data-toggleplaylist]").forEach((el) => el.addEventListener("click", () => toggleLib("playlists", el.dataset.toggleplaylist)));
  view.querySelectorAll("[data-view]").forEach((el) => el.addEventListener("click", () => { store.data.shelfView = el.dataset.view; persist(); render(); }));
  view.querySelectorAll("[data-note]").forEach((el) => el.addEventListener("click", () => { const k = el.dataset.note; store.data.notifications[k] = !store.data.notifications[k]; persist(); render(); }));
  view.querySelectorAll("[data-follow]").forEach((el) => el.addEventListener("click", () => { store.data.profile.followPolicy = el.dataset.follow; persist(); render(); }));
  view.querySelectorAll("[data-sharepl]").forEach((el) => el.addEventListener("click", () => toggleShared(el.dataset.sharepl)));
  view.querySelectorAll("[data-movepl]").forEach((el) => el.addEventListener("click", () => moveShared(el.dataset.movepl)));
  view.querySelectorAll("[data-editplaylist]").forEach((el) => el.addEventListener("click", () => editPlaylistSheet(el, el.dataset.editplaylist)));

  const find = $("findInput");
  if (find) {
    find.addEventListener("input", () => { ui.query = find.value; const html = findPage(); view.innerHTML = html; bindView(); $("findInput").focus(); $("findInput").setSelectionRange(ui.query.length, ui.query.length); });
  }
  $("sortBtn")?.addEventListener("click", (e) => openSort(e.currentTarget));
  $("newPlaylistBtn")?.addEventListener("click", (e) => createPlaylistSheet(e.currentTarget));
  $("accountBtn")?.addEventListener("click", (e) => openAccount(e.currentTarget));
  $("storyBtn")?.addEventListener("click", openStory);
  $("photoBtn")?.addEventListener("click", () => $("photoPicker").click());
  $("activityToggle")?.addEventListener("click", () => { store.data.profile.listeningActivity = !store.data.profile.listeningActivity; persist(); render(); });
  $("saveProfile")?.addEventListener("click", saveProfile);
  $("deleteProfile")?.addEventListener("click", (e) => confirmDelete(e.currentTarget));
  $("restoreProfile")?.addEventListener("click", () => { store.reset(); render(); });

  const route = currentRoute();
  if (["home", "fresh", "air", "shelf", "find", "playlists", "artists", "albums", "songs", "saved", "settings", "recap"].includes(route.name)) {
    setTopActions(`<button class="round-btn" id="bellBtn" aria-label="Alerts">${icon("bell")}</button><button class="round-btn" id="acctTop" aria-label="Account">${icon("person")}</button>`);
    $("bellBtn").onclick = (e) => openNotes(e.currentTarget);
    $("acctTop").onclick = (e) => openAccount(e.currentTarget);
  } else if (route.name === "editProfile") {
    setTopActions(`<button class="round-btn" id="saveTop" aria-label="Save">${icon("check")}</button>`);
    $("saveTop").onclick = saveProfile;
  } else {
    setTopActions(`<button class="round-btn" id="moreTop" aria-label="More">${icon("more")}</button>`);
    $("moreTop").onclick = (e) => openMore(e.currentTarget, `${route.name}:${route.id || ""}`);
  }
}

function go(spec) {
  const [name, id] = spec.split(":");
  navigate({ name, id });
}

function playIds(ids, shuffle = false) {
  ui.queue = shuffle ? [...ids].sort(() => Math.random() - 0.5) : [...ids];
  ui.qIndex = 0;
  startCurrent();
}
function playSong(id, queue) {
  if (queue) ui.queue = queue;
  else if (!ui.queue.includes(id)) ui.queue = [id, ...songs.map((s) => s.id).filter((x) => x !== id)];
  ui.qIndex = Math.max(0, ui.queue.indexOf(id));
  startCurrent();
}
function startCurrent() {
  const s = currentSong();
  if (!s) return;
  engine.setVolume(store.data.player.volume);
  engine.play(s, 0);
  store.data.recents = [s.id, ...store.data.recents.filter((x) => x !== s.id)].slice(0, 12);
  persist();
  updateMini();
  if (ui.nowOpen) renderNow();
}
function togglePlay() {
  if (!currentSong()) {
    playSong(songs[0].id);
    return;
  }
  if (engine.playing) engine.pause();
  else engine.play(currentSong(), engine.currentTime() >= currentSong().duration ? 0 : engine.currentTime());
  updateMini();
  if (ui.nowOpen) renderNow();
}
function nextTrack() {
  if (!ui.queue.length) return;
  if (store.data.player.repeat === "one") { startCurrent(); return; }
  if (ui.qIndex < ui.queue.length - 1) ui.qIndex++;
  else if (store.data.player.repeat === "all") ui.qIndex = 0;
  else { engine.pause(); updateMini(); return; }
  startCurrent();
}
function prevTrack() {
  if (engine.currentTime() > 3) { engine.seek(0); return; }
  ui.qIndex = Math.max(0, ui.qIndex - 1);
  startCurrent();
}

engine.onEnded = () => nextTrack();
engine.onTick = (t) => {
  const s = currentSong();
  if (!s) return;
  $("miniProgress").style.width = `${(t / s.duration) * 100}%`;
  const scrub = $("npScrub");
  if (scrub && document.activeElement !== scrub) {
    scrub.value = String(Math.floor((t / s.duration) * 1000));
    $("npCur").textContent = formatTime(t);
  }
  const line = document.querySelectorAll(".lyric-line");
  if (line.length) {
    const idx = Math.min(line.length - 1, Math.floor((t / s.duration) * line.length));
    line.forEach((el, i) => el.classList.toggle("on", i === idx));
  }
};

function updateMini() {
  const s = currentSong();
  $("miniPlayer").hidden = !s;
  if (!s) return;
  $("miniArt").innerHTML = coverSvg(s.id, s.title);
  $("miniTitle").textContent = s.title;
  $("miniArtist").textContent = s.artistName;
  $("miniPlay").innerHTML = engine.playing ? icon("pause") : icon("play");
}

function openNow() {
  if (!currentSong()) return;
  ui.nowOpen = true;
  $("nowPlaying").hidden = false;
  renderNow();
}
function closeNow() {
  ui.nowOpen = false;
  $("nowPlaying").hidden = true;
}
function renderNow() {
  const s = currentSong();
  if (!s) return;
  const fav = store.data.favorites.includes(s.id);
  const sh = store.data.player.shuffle;
  const rp = store.data.player.repeat;
  $("nowPlaying").innerHTML = `
    <div class="np-top">
      <button id="npClose">${icon("back")}</button>
      <div>Now playing</div>
      <button id="npMore">${icon("more")}</button>
    </div>
    <div class="np-art">${coverSvg(s.albumId, s.title)}</div>
    <div class="np-title">${s.title}</div>
    <button class="np-artist" data-goartist="${s.artistId}">${s.artistName}</button>
    <input class="scrub" id="npScrub" type="range" min="0" max="1000" value="0">
    <div class="times"><span id="npCur">0:00</span><span>${formatTime(s.duration)}</span></div>
    <div class="transport">
      <button id="npPrev">${icon("prev")}</button>
      <button class="play-lg" id="npPlay">${engine.playing ? icon("pause") : icon("play")}</button>
      <button id="npNext">${icon("next")}</button>
    </div>
    <div class="np-row">
      <button id="npShuffle" class="${sh ? "on" : ""}">${icon("shuffle")}</button>
      <button id="npRepeat" class="${rp !== "off" ? "on" : ""}">${icon("repeat")}</button>
      <button id="npFav">${fav ? icon("heartFill") : icon("heart")}</button>
      <button id="npLyrics">${icon("lyrics")}</button>
      <button id="npQueue">${icon("queue")}</button>
      <button id="npDevice">${icon("device")}</button>
    </div>
    <div class="np-row" style="align-items:center;gap:10px">${icon("volume")}<input class="vol" id="npVol" type="range" min="0" max="1" step="0.01" value="${store.data.player.volume}"></div>`;
  $("npClose").onclick = closeNow;
  $("npMore").onclick = (e) => openMore(e.currentTarget, `song:${s.id}`);
  $("npPlay").onclick = togglePlay;
  $("npNext").onclick = nextTrack;
  $("npPrev").onclick = prevTrack;
  $("npShuffle").onclick = () => { store.data.player.shuffle = !store.data.player.shuffle; if (store.data.player.shuffle) ui.queue = [...ui.queue].sort(() => Math.random() - 0.5); persist(); renderNow(); };
  $("npRepeat").onclick = () => { const order = ["off", "all", "one"]; store.data.player.repeat = order[(order.indexOf(store.data.player.repeat) + 1) % 3]; persist(); renderNow(); toast(`Repeat ${store.data.player.repeat}`); };
  $("npFav").onclick = () => { toggleFav(s.id); renderNow(); };
  $("npLyrics").onclick = openLyrics;
  $("npQueue").onclick = openQueue;
  $("npDevice").onclick = (e) => openDevices(e.currentTarget);
  $("npVol").oninput = (e) => { store.data.player.volume = Number(e.target.value); engine.setVolume(store.data.player.volume); persist(); };
  $("npScrub").oninput = (e) => engine.seek((Number(e.target.value) / 1000) * s.duration);
  $("nowPlaying").querySelector("[data-goartist]").onclick = () => { closeNow(); navigate({ name: "artist", id: s.artistId }); };
}

function openLyrics() {
  const s = currentSong();
  $("lyricsView").hidden = false;
  $("lyricsView").innerHTML = `<div class="np-top"><button id="lyClose">${icon("close")}</button><div>Words</div><span></span></div>
    <p class="muted">${s.title} · original placeholder lines</p>
    ${s.lyrics.map((l) => `<div class="lyric-line">${l}</div>`).join("")}`;
  $("lyClose").onclick = () => { $("lyricsView").hidden = true; };
}
function openQueue() {
  $("queueView").hidden = false;
  $("queueView").innerHTML = `<div class="np-top"><button id="qClose">${icon("close")}</button><div>Up next</div><span></span></div>
    ${ui.queue.map((id, i) => { const s = songById(id); return `<button class="row" data-qi="${i}" style="grid-template-columns:48px 1fr;color:white;border-color:#2a2438">${art(s.id, s.title)}<div><div class="t">${s.title}</div><div class="s">${s.artistName}${i === ui.qIndex ? " · playing" : ""}</div></div></button>`; }).join("")}`;
  $("qClose").onclick = () => { $("queueView").hidden = true; };
  $("queueView").querySelectorAll("[data-qi]").forEach((el) => el.onclick = () => { ui.qIndex = Number(el.dataset.qi); startCurrent(); openQueue(); });
}

function openMore(source, spec) {
  const [kind, id] = spec.split(":");
  const items = [];
  if (kind === "song") {
    items.push(["Play next", () => { ui.queue.splice(ui.qIndex + 1, 0, id); toast("Playing next"); }]);
    items.push(["Add to shelf", () => toggleLib("songs", id)]);
    items.push(["Favorite", () => toggleFav(id)]);
    items.push(["Save offline", () => toggleLib("downloaded", id)]);
    items.push(["Add to playlist", () => pickPlaylist(source, id)]);
    items.push(["Share", () => openShare(source, spec)]);
    items.push(["Go to album", () => navigate({ name: "album", id: songById(id).albumId })]);
    items.push(["Go to artist", () => navigate({ name: "artist", id: songById(id).artistId })]);
  } else if (kind === "album") {
    items.push(["Play", () => playIds(songsForAlbum(id).map((s) => s.id))]);
    items.push(["Add to shelf", () => toggleLib("albums", id)]);
    items.push(["Share", () => openShare(source, spec)]);
  } else if (kind === "playlist") {
    items.push(["Play", () => playIds(playlistAny(id).songIds)]);
    items.push(["Share", () => openShare(source, spec)]);
    if (!playlistAny(id).curated) items.push(["Delete playlist", () => deletePlaylist(id)]);
  } else {
    items.push(["Share", () => openShare(source, spec)]);
  }
  openGlass({
    source, kind: "menu",
    html: `<h3>More</h3>${items.map((it, i) => `<button class="menu-item" data-mi="${i}">${it[0]}</button>`).join("")}`,
  });
  document.querySelectorAll("[data-mi]").forEach((el) => el.onclick = () => { closeGlass(); items[Number(el.dataset.mi)][1](); render(); });
}

function openShare(source, spec) {
  openGlass({
    source, kind: "sheet",
    html: `<h3>Share</h3><p class="muted small">${spec}</p>
      <button class="menu-item" id="copyLink">Copy Pixel link</button>
      <button class="menu-item" id="shareClose">Done</button>`,
  });
  $("copyLink")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(`pixel://${spec}`); toast("Link copied"); } catch { toast(`pixel://${spec}`); }
    closeGlass();
  });
  $("shareClose")?.addEventListener("click", () => closeGlass());
}

function openSort(source) {
  openGlass({
    source, kind: "menu",
    html: `<h3>Sort</h3>
      <button class="menu-item" data-sort="title">Title</button>
      <button class="menu-item" data-sort="artist">Artist</button>
      <button class="menu-item" data-sort="recent">Recent</button>`,
  });
  document.querySelectorAll("[data-sort]").forEach((el) => el.onclick = () => { store.data.shelfSort = el.dataset.sort; persist(); closeGlass(); render(); });
}

function openAccount(source) {
  const p = store.data.profile;
  openGlass({
    source, kind: "sheet",
    html: `<h3>Account</h3>
      <p><strong>${p.name}</strong><br><span class="muted">${p.username}</span></p>
      <button class="menu-item" id="acctProfile">Open profile</button>
      <button class="menu-item" id="acctEdit">Edit profile</button>
      <button class="menu-item" id="acctNotes">Notes & alerts</button>
      <button class="menu-item" id="acctClose">Close</button>`,
  });
  $("acctProfile").onclick = () => { closeGlass(); navigate({ name: "profile" }); };
  $("acctEdit").onclick = () => { closeGlass(); navigate({ name: "editProfile" }); };
  $("acctNotes").onclick = () => { closeGlass(); navigate({ name: "settings" }); };
  $("acctClose").onclick = () => closeGlass();
}

function openNotes(source) {
  openGlass({
    source, kind: "sheet",
    html: `<h3>Alerts</h3><p class="muted">No new alerts. Your switches live in Notes & alerts.</p>
      <button class="menu-item" id="notesGo">Open switches</button>`,
  });
  $("notesGo").onclick = () => { closeGlass(); navigate({ name: "settings" }); };
}

function openDevices(source) {
  openGlass({
    source, kind: "sheet",
    html: `<h3>Output</h3>
      <button class="menu-item">This device ${icon("check")}</button>
      <button class="menu-item">Pixel Speaker (demo)</button>
      <button class="menu-item">Desk Tiles (demo)</button>
      <p class="muted small">Demo outputs stay on this browser.</p>`,
  });
}

function createPlaylistSheet(source) {
  openGlass({
    source, kind: "sheet",
    html: `<h3>New playlist</h3><label class="form-row"><span>Title</span><input id="plTitle" placeholder="Night tiles"></label>
      <button class="pill" id="plCreate" style="margin-top:12px">Create</button>`,
  });
  $("plCreate").onclick = () => {
    const title = $("plTitle").value.trim() || "Untitled tiles";
    const id = `up-${Date.now()}`;
    store.data.userPlaylists.unshift({ id, title, songIds: [], updatedAt: Date.now() });
    persist(); closeGlass(); navigate({ name: "playlist", id });
  };
}
function editPlaylistSheet(source, id) {
  const pl = store.data.userPlaylists.find((p) => p.id === id);
  openGlass({
    source, kind: "sheet",
    html: `<h3>Edit playlist</h3><label class="form-row"><span>Title</span><input id="plRename" value="${pl.title}"></label>
      <button class="pill" id="plSave" style="margin-top:12px">Save</button>
      <button class="menu-item danger" id="plDelete">Delete playlist</button>`,
  });
  $("plSave").onclick = () => { pl.title = $("plRename").value.trim() || pl.title; pl.updatedAt = Date.now(); persist(); closeGlass(); render(); };
  $("plDelete").onclick = () => { closeGlass(); deletePlaylist(id); };
}
function deletePlaylist(id) {
  store.data.userPlaylists = store.data.userPlaylists.filter((p) => p.id !== id);
  persist(); back(); toast("Playlist deleted");
}
function pickPlaylist(source, songId) {
  openGlass({
    source, kind: "sheet",
    html: `<h3>Add to playlist</h3>${store.data.userPlaylists.map((p) => `<button class="menu-item" data-addpl="${p.id}">${p.title}</button>`).join("") || `<p class="muted">Create a playlist first.</p>`}`,
  });
  document.querySelectorAll("[data-addpl]").forEach((el) => el.onclick = () => {
    const pl = store.data.userPlaylists.find((p) => p.id === el.dataset.addpl);
    if (!pl.songIds.includes(songId)) pl.songIds.push(songId);
    pl.updatedAt = Date.now(); persist(); closeGlass(); toast("Added");
  });
}

function toggleFav(id) {
  const f = store.data.favorites;
  store.data.favorites = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
  persist(); render(); updateMini();
}
function toggleLib(kind, id) {
  const arr = store.data.library[kind];
  store.data.library[kind] = arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];
  persist(); render(); toast(arr.includes(id) ? "Removed" : "Added to shelf");
}
function toggleShared(id) {
  const arr = store.data.profile.sharedPlaylistIds;
  store.data.profile.sharedPlaylistIds = arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];
  persist(); render();
}
function moveShared(spec) {
  const [id, dir] = spec.split(":");
  const arr = store.data.profile.sharedPlaylistIds;
  const i = arr.indexOf(id);
  const j = i + Number(dir);
  if (i < 0 || j < 0 || j >= arr.length) return;
  [arr[i], arr[j]] = [arr[j], arr[i]];
  persist(); render();
}
function saveProfile() {
  store.data.profile.name = $("editName")?.value.trim() || store.data.profile.name;
  store.data.profile.username = $("editUser")?.value.trim() || store.data.profile.username;
  persist(); toast("Profile saved");
  const stack = currentStack();
  if (stack[stack.length - 1]?.name === "editProfile") stack.pop();
  if (stack[stack.length - 1]?.name !== "profile") stack.push({ name: "profile" });
  render("pop");
}
function confirmDelete(source) {
  openGlass({
    source, kind: "sheet",
    html: `<h3>Delete profile?</h3><p class="muted">This clears the local profile on this device.</p>
      <button class="menu-item danger" id="confirmDel">Delete profile</button>
      <button class="menu-item" id="cancelDel">Cancel</button>`,
  });
  $("confirmDel").onclick = () => {
    store.data.profile.deleted = true; persist(); closeGlass();
    const stack = currentStack();
    if (stack[stack.length - 1]?.name === "editProfile") stack.pop();
    if (stack[stack.length - 1]?.name !== "profile") stack.push({ name: "profile" });
    render("pop");
  };
  $("cancelDel").onclick = () => closeGlass();
}

function openStory() {
  ui.storyStep = 0;
  $("storyView").hidden = false;
  paintStory();
}
function paintStory() {
  const slides = [
    { t: "Your 2026 tiles", b: `${recaps.year.minutes.toLocaleString()} minutes of fictional sound.` },
    { t: "Top mood", b: recaps.year.topGenre },
    { t: "Longest streak", b: `${recaps.year.streak} days` },
    { t: "Top track", b: songById(recaps.year.topSongIds[0]).title },
  ];
  const s = slides[ui.storyStep];
  $("storyView").innerHTML = `
    <div class="story-progress">${slides.map((_, i) => `<i class="${i <= ui.storyStep ? "on" : ""}"></i>`).join("")}</div>
    <div class="np-top"><span></span><button id="storyClose">${icon("close")}</button></div>
    <div class="story-card"><div class="small">Pixel recap</div><h1>${s.t}</h1><p>${s.b}</p></div>
    <div class="actions"><button class="pill" id="storyNext">${ui.storyStep === slides.length - 1 ? "Done" : "Next"}</button></div>`;
  $("storyClose").onclick = () => { $("storyView").hidden = true; };
  $("storyNext").onclick = () => {
    if (ui.storyStep >= slides.length - 1) $("storyView").hidden = true;
    else { ui.storyStep++; paintStory(); }
  };
}

function updateChrome() {
  const collapsed = view.scrollTop > 28;
  $("inlineTitle").classList.toggle("show", collapsed);
}

function bootTabs() {
  const buttons = [...document.querySelectorAll(".mob-tab")];
  window.__pixelTabs = window.PixelTabBar.createFluidPill({
    wrap: $("tabCapsule"),
    track: $("mobTrack"),
    buttons,
    getIndex: () => TABS.indexOf(ui.tab),
    onSelect: (idx) => switchTab(idx),
  });
  const relayout = () => window.__pixelTabs.snapTo(TABS.indexOf(ui.tab));
  window.addEventListener("resize", relayout, { passive: true });
  new ResizeObserver(relayout).observe($("tabCapsule"));
  relayout();
}

function boot() {
  fillTabIcons();
  bootTabs();
  $("btnBack").onclick = back;
  $("searchFab").onclick = () => {
    ui.findMode = true;
    $("searchFab").classList.add("on");
    render("push");
  };
  $("miniOpen").onclick = openNow;
  $("miniPlay").onclick = (e) => { e.stopPropagation(); togglePlay(); };
  $("miniNext").onclick = (e) => { e.stopPropagation(); nextTrack(); };
  view.addEventListener("scroll", updateChrome, { passive: true });
  $("photoPicker").onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { store.data.profile.photo = reader.result; persist(); render(); };
    reader.readAsDataURL(file);
  };
  render();
  setTimeout(() => $("splash").classList.add("hide"), 900);
}

boot();
