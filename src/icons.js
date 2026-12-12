// Line icons used for the controls.
const icon = (() => {
  const paths = {
    guide:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14"/>',
    undo:'<path d="m9 5-6 6 6 6M4 11h10a7 7 0 0 1 7 7"/>',
    reset:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
    map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15"/>',
    list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1" stroke-width="2.3"/>',
    plus:'<path d="M5 12h14M12 5v14"/>',
    minus:'<path d="M5 12h14"/>',
    fit:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
    bulb:'<path d="M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8zM10 21h4M12 17v-5l-2-2m2 2 2-2"/>',
    buildings:'<path d="M3 21h18M5 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17m0-11h4v11M8.5 7h.5m3 0h.5m-4 4h.5m3 0h.5m-4 4h.5m3 0h.5M10 21v-2"/>',
    cable:'<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M16 6H6a3 3 0 0 0 0 6h12a3 3 0 0 1 0 6H8"/>',
    groups:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
  };
  return (key,size=20) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${paths[key]}</svg>`;
})();
