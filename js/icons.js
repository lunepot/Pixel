/** Original Pixel icon set — drawn for this app, not copied from any catalog. */
const S = (d, extra = "") =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${extra}</svg>`;

export const icons = {
  home: S('<path d="M4.5 11.2 12 4.8l7.5 6.4V19a1.4 1.4 0 0 1-1.4 1.4h-4.2v-5.2H10.1v5.2H5.9A1.4 1.4 0 0 1 4.5 19Z"/>'),
  homeFill: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.2 4.4a1.2 1.2 0 0 1 1.6 0l7.2 6.2c.4.3.6.8.6 1.3V19a2 2 0 0 1-2 2h-4.1v-5.4H9.5V21H5.4a2 2 0 0 1-2-2v-7.1c0-.5.2-1 .6-1.3Z"/></svg>`,
  fresh: S('<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8 9h8M8 12.5h5"/><circle cx="16.2" cy="15.4" r="1.3" fill="currentColor" stroke="none"/>'),
  freshFill: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5h10A3.5 3.5 0 0 1 20.5 8v8A3.5 3.5 0 0 1 17 19.5H7A3.5 3.5 0 0 1 3.5 16V8A3.5 3.5 0 0 1 7 4.5Zm1.4 4.2a.9.9 0 0 0 0 1.8h7.2a.9.9 0 1 0 0-1.8Zm0 3.6a.9.9 0 0 0 0 1.8h4.4a.9.9 0 1 0 0-1.8Zm7.3 3.7a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/></svg>`,
  air: S('<circle cx="12" cy="12" r="2"/><path d="M8.2 8.2a5.4 5.4 0 0 0 0 7.6M15.8 8.2a5.4 5.4 0 0 1 0 7.6M5.4 5.4a9.2 9.2 0 0 0 0 13.2M18.6 5.4a9.2 9.2 0 0 1 0 13.2"/>'),
  airFill: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="2.3"/><path d="M7.4 7.4a6.5 6.5 0 0 0 0 9.2l1.3-1.3a4.7 4.7 0 0 1 0-6.6Zm9.2 0-1.3 1.3a4.7 4.7 0 0 1 0 6.6l1.3 1.3a6.5 6.5 0 0 0 0-9.2ZM4.6 4.6a10.4 10.4 0 0 0 0 14.8l1.3-1.3a8.6 8.6 0 0 1 0-12.2Zm14.8 0-1.3 1.3a8.6 8.6 0 0 1 0 12.2l1.3 1.3a10.4 10.4 0 0 0 0-14.8Z"/></svg>`,
  shelf: S('<path d="M5 5.5h4.2v13H5zM10.4 5.5H14v13h-3.6zM16.2 6.2 19.4 18"/>'),
  shelfFill: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4.4" y="5" width="4.4" height="14" rx="1"/><rect x="10.2" y="5" width="4.2" height="14" rx="1"/><path d="M16.1 5.6a1 1 0 0 1 1.9.3l2.6 12.2a1 1 0 1 1-2 .4L16 6.4a1 1 0 0 1 .1-.8Z"/></svg>`,
  find: S('<circle cx="11" cy="11" r="6.2"/><path d="m16.2 16.2 3.6 3.6"/>'),
  back: S('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
  close: S('<path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5"/>'),
  check: S('<path d="M5.5 12.5 10 17l8.5-9.5"/>'),
  more: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/></svg>`,
  plus: S('<path d="M12 5.5v13M5.5 12h13"/>'),
  play: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 6.2v11.6L18.2 12Z"/></svg>`,
  pause: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.4" y="5.4" width="3.8" height="13.2" rx="1.2"/><rect x="13.8" y="5.4" width="3.8" height="13.2" rx="1.2"/></svg>`,
  next: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6.2v11.6L14.8 12Z"/><rect x="16.2" y="6" width="2.6" height="12" rx="1"/></svg>`,
  prev: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 6.2v11.6L9.2 12Z"/><rect x="5.2" y="6" width="2.6" height="12" rx="1"/></svg>`,
  shuffle: S('<path d="M4 7.5h3.4l8.4 9H20M20 16.5l-2.4-2.4M20 16.5l-2.4 2.4M4 16.5h3.4l2.2-2.4M13.2 9.6 15.8 7.5H20M20 7.5l-2.4-2.4M20 7.5l-2.4 2.4"/>'),
  repeat: S('<path d="M16.5 4.5 20 8l-3.5 3.5M20 8H8.2A3.7 3.7 0 0 0 4.5 11.7M7.5 19.5 4 16l3.5-3.5M4 16h11.8A3.7 3.7 0 0 0 19.5 12.3"/>'),
  heart: S('<path d="M12 19.4S4.8 14.8 4.8 9.6A3.9 3.9 0 0 1 12 6.6a3.9 3.9 0 0 1 7.2 3c0 5.2-7.2 9.8-7.2 9.8Z"/>'),
  heartFill: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 19.6S4.4 14.8 4.4 9.5A4.2 4.2 0 0 1 12 6.2a4.2 4.2 0 0 1 7.6 3.3c0 5.3-7.6 10.1-7.6 10.1Z"/></svg>`,
  lyrics: S('<path d="M5 6.5h14M5 11h14M5 15.5h9M5 20h6"/>'),
  queue: S('<path d="M4.5 7h12M4.5 12h12M4.5 17h7"/><path d="M16.8 14.6v5.2l4.4-2.6Z" fill="currentColor" stroke="none"/>'),
  share: S('<circle cx="6.2" cy="12" r="2.3"/><circle cx="17.6" cy="6.2" r="2.3"/><circle cx="17.6" cy="17.8" r="2.3"/><path d="m8.3 10.9 7-3.5M8.3 13.1l7 3.5"/>'),
  device: S('<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M8 19.5h8M12 16v3.5"/>'),
  volume: S('<path d="M4.5 10v4h3.2L12 17.6V6.4L7.7 10Z" fill="currentColor" stroke="none"/><path d="M15.2 9.4a3.6 3.6 0 0 1 0 5.2M17.6 7.2a6.6 6.6 0 0 1 0 9.6"/>'),
  bell: S('<path d="M6.2 16.5h11.6l-1.2-1.6V11a4.6 4.6 0 1 0-9.2 0v3.9Z"/><path d="M10 16.8a2 2 0 0 0 4 0"/>'),
  person: S('<circle cx="12" cy="8.4" r="3.3"/><path d="M5.2 19.2a6.8 6.8 0 0 1 13.6 0"/>'),
  grid: S('<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>'),
  list: S('<path d="M8 7h12M8 12h12M8 17h12"/><circle cx="4.6" cy="7" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.6" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.6" cy="17" r="1.1" fill="currentColor" stroke="none"/>'),
  sort: S('<path d="M8 6.5h12M8 12h8M8 17.5h5"/><path d="M4.5 6.5v11M4.5 17.5 2.8 15.6M4.5 17.5l1.7-1.9"/>'),
  download: S('<path d="M12 4.8v10.2m0 0 3.8-3.8M12 15 8.2 11.2M5 19.2h14"/>'),
  trash: S('<path d="M5 7.2h14M9.2 7.2V5.4h5.6v1.8M7 7.2l.8 12h8.4l.8-12"/>'),
  edit: S('<path d="M5 16.8 15.6 6.2l2.2 2.2L7.2 19H5Z"/><path d="m13.8 8 2.2 2.2"/>'),
  camera: S('<path d="M4.5 8.5h3l1.4-2h6.2l1.4 2H19.5A1.5 1.5 0 0 1 21 10v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18v-8A1.5 1.5 0 0 1 4.5 8.5Z"/><circle cx="12" cy="13.6" r="3.1"/>'),
  chevron: S('<path d="m9 6.5 6 5.5-6 5.5"/>'),
  spark: S('<path d="M12 3.8 13.4 9 18.6 10.4 13.4 11.8 12 17l-1.4-5.2L5.4 10.4 10.6 9Z"/>'),
  recap: S('<rect x="4.5" y="5" width="15" height="14" rx="2.4"/><path d="M8 9.5h8M8 13h5"/>'),
  settings: S('<circle cx="12" cy="12" r="2.6"/><path d="M12 4.2v2.1M12 17.7v2.1M4.2 12h2.1M17.7 12h2.1M6.4 6.4l1.5 1.5M16.1 16.1l1.5 1.5M17.6 6.4l-1.5 1.5M7.9 16.1l-1.5 1.5"/>'),
  radioLive: S('<circle cx="12" cy="12" r="2"/><path d="M7.6 7.6a6.2 6.2 0 0 0 0 8.8M16.4 7.6a6.2 6.2 0 0 1 0 8.8"/>'),
};

export function icon(name) {
  return icons[name] || "";
}
