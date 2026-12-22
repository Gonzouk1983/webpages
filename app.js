'use strict';

/* 1. Page helpers */
const $ = id => document.getElementById(id);

function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

/* 2. Fixed application and bookmark links from config.js */
function renderTiles() {
  for (const kind of ['apps', 'links']) {
    const container = $(kind);
    container.replaceChildren();

    for (const item of CONFIG[kind]) {
      const url = safeUrl(item.url);
      const isApp = kind === 'apps';
      const tile = el(url ? 'a' : 'button', isApp ? 'tile' : 'quick');

      if (url) {
        tile.href = url;
        tile.target = '_blank';
        tile.rel = 'noopener noreferrer';
      } else {
        tile.type = 'button';
        tile.disabled = true;
        tile.title = 'URL not configured in config.js';
      }

      const iconContainer = el('span', 'tile-icon');
      iconContainer.style.setProperty('--tile-color', item.color || '#bda0ff');
      iconContainer.innerHTML = icon(item.icon);
      tile.append(iconContainer);

      const name = el('span', isApp ? 'tile-name' : '', item.name);
      if (isApp) {
        const content = el('div');
        content.append(name, el('span', 'tile-label', url ? 'Open application' : 'Not configured'));
        tile.append(content);
      } else {
        tile.append(name);
      }

      container.append(tile);
    }
  }
}

/* 3. Clock and greeting */
function tick() {
  const now = new Date();
  const hour = now.getHours();

  $('clock').textContent = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  $('date').textContent = now.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  $('greeting').textContent = greeting + ', ' + CONFIG.name + '.';
}

/* 4. Fullscreen (the only header control) */
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (document.documentElement.requestFullscreen) {
      await document.documentElement.requestFullscreen();
    } else {
      alert('Fullscreen is not supported here. Try browser fullscreen.');
    }
  } catch {
    alert('Fullscreen is not available in this browser.');
  }
}

/* 5. Notes remain in browser storage.
 * Other old preferences are ignored, but preserved in storage.
 */
function readStoredData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function updateNotes(event) {
  try {
    const previous = readStoredData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...previous, notes: event.target.value }));
    $('saved').textContent = 'Saved locally';
  } catch {
    $('saved').textContent = 'Unable to save';
  }
}

/* 6. Initialise */
$('full').innerHTML = icon('expand');
$('searchIcon').innerHTML = icon('search');
$('full').onclick = toggleFullscreen;
$('notes').value = readStoredData().notes ?? CONFIG.notes;
$('notes').oninput = updateNotes;

if (!document.fullscreenEnabled) {
  $('full').title = 'Fullscreen may not be supported in this browser';
}

renderTiles();
tick();
setInterval(tick, 1000);
