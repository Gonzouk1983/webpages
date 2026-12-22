'use strict';

// SVG icons used by the dashboard. The paths are static and safe to render.
const icons = {
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  moon:'<path d="M20.8 15.2A9 9 0 0 1 8.8 3.2 9 9 0 1 0 20.8 15.2z"/>',
  expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m10 2-1 3-3 1-3-1-1 3 2 2v4l-2 2 1 3 3-1 3 1 1 3h4l1-3 3-1 3 1 1-3-2-2v-4l2-2-1-3-3 1-3-1-1-3z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
  monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-4 0h8"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
  wallet:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M21 10h-6a2 2 0 0 0 0 4h6M3 8V6l14-3v2"/>',
  trophy:'<path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4M12 14v5m-4 2h8m-6-2h4"/>',
  server:'<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M12 7h5m-5 10h5"/>',
  box:'<path d="m12 3 9 5v9l-9 5-9-5V8zM3 8l9 5 9-5m-9 5v9"/>',
  drive:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 14h18m-14 3h.01M11 17h.01"/>',
  house:'<path d="m3 11 9-8 9 8v9h-6v-6H9v6H3z"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  chat:'<path d="M20 11a8 8 0 0 1-8 8H4l2-5a8 8 0 1 1 14-3z"/><path d="M8 11h8"/>',
  shop:'<path d="M4 7h16l-1 14H5zM8 7V5a4 4 0 0 1 8 0v2"/>',
  news:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8v4H8zM8 15h8m-8 3h6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>'
};

function icon(name) {
  const path = icons[name] || icons.globe;
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>';
}
