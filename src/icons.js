// Line icons used for the controls.
const icon = (() => {
  const paths = {
    trophy:'<path d="M7 4h10v4c0 5-2 7-5 7s-5-2-5-7zM7 6H3v1c0 4 2 5 5 5m9-6h4v1c0 4-2 5-5 5m-4 3v5m-4 0h8"/>',
    solver:'<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.5 6h9M6.5 8l4 8m3 0 4-8"/>',
    experiment:'<path d="M9 3h6m-5 0v6l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M8 13h8"/>',
    guide:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14"/>',
    undo:'<path d="m9 5-6 6 6 6M4 11h10a7 7 0 0 1 7 7"/>',
    reset:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
    map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15"/>',
    list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1" stroke-width="2.3"/>',
    plus:'<path d="M5 12h14M12 5v14"/>',
    minus:'<path d="M5 12h14"/>',
    fit:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9.3 9a2.8 2.8 0 1 1 4.4 2.4c-1.2.7-1.7 1.2-1.7 2.6m0 2.8v.2"/>',
    bulb:'<path d="M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8zM10 21h4M12 17v-5l-2-2m2 2 2-2"/>',
    buildings:'<path d="M3 21h18M5 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17m0-11h4v11M8.5 7h.5m3 0h.5m-4 4h.5m3 0h.5m-4 4h.5m3 0h.5M10 21v-2"/>',
    cable:'<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M16 6H6a3 3 0 0 0 0 6h12a3 3 0 0 1 0 6H8"/>',
    groups:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/>',
    check:'<path d="m5 12 5 5L20 6" stroke-width="2.6"/>',
    compare:'<path d="M3 21h18M6 17v-6m6 6V4m6 13V8" stroke-width="2.3"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',
    pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
    next:'<path d="M4 5v14l10-7Z" fill="currentColor"/><path d="M19 5v14"/>',
    back:'<path d="M20 5v14l-10-7Z" fill="currentColor"/><path d="M5 5v14"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-5m0-4v.5"/>',
    edit:'<path d="m5 14 11-11a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L10 19l-7 2zm9-9 5 5"/>',
    warning:'<path d="M10 4 2 18a2 2 0 0 0 2 3h16a2 2 0 0 0 2-3L14 4q-2-3-4 0ZM12 10v4m0 3v.2"/>',
    sliders:'<path d="M3 7h5m5 0h8M3 17h9m5 0h4"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
    flag:'<path d="M5 21V3m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>'
  };
  return (key,size=20) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${paths[key]}</svg>`;
})();
