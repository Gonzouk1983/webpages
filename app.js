'use strict';

/* ==========================================================
   1. Browser preferences and small helper functions
   ========================================================== */

const $ = id => document.getElementById(id);

function loadPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return saved ? { ...structuredClone(CONFIG), ...saved } : structuredClone(CONFIG);
  } catch {
    return structuredClone(CONFIG);
  }
}

let data = loadPreferences();

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

// Only allow normal web addresses, never javascript: or other schemes.
function safeUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function btn(label, onClick, className = '') {
  const button = el('button', className, label);
  button.type = 'button';
  button.onclick = onClick;
  return button;
}

/* ==========================================================
   2. Application tiles and quick links
   ========================================================== */

function renderTiles() {
  for (const kind of ['apps', 'links']) {
    const container = $(kind);
    container.replaceChildren();

    for (const item of data[kind]) {
      const url = safeUrl(item.url);
      const isApp = kind === 'apps';
      const tile = el(url ? 'a' : 'button', isApp ? 'tile' : 'quick');

      if (url) {
        tile.href = url;
        tile.target = '_blank';
        tile.rel = 'noopener noreferrer';
      } else {
        tile.type = 'button';
        tile.addEventListener('click', () => editItem(kind, item.id));
      }

      const iconContainer = el('span', 'tile-icon');
      iconContainer.style.setProperty('--tile-color', item.color || '#bda0ff');
      iconContainer.innerHTML = icon(item.icon);
      tile.append(iconContainer);

      const name = el('span', isApp ? 'tile-name' : '', item.name);

      if (isApp) {
        const content = el('div');
        content.append(name, el('span', 'tile-label', url ? 'Open application' : 'Set link'));
        tile.append(content);
      } else {
        tile.append(name);
      }

      container.append(tile);
    }

    if (!data[kind].length) {
      container.append(el('p', 'empty', 'No shortcuts yet. Use Manage to add one.'));
    }
  }
}

/* ==========================================================
   3. Clock, greeting and appearance
   ========================================================== */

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
  $('greeting').textContent = greeting + ', ' + (data.name || 'Gonzo') + '.';
}

function apply() {
  document.body.classList.toggle('light', data.theme === 'light');
  $('theme').innerHTML = icon(data.theme === 'light' ? 'moon' : 'sun');
  $('engine').value = data.engine;
  $('notes').value = data.notes;
  renderTiles();
  tick();
}

function toggleTheme() {
  data.theme = data.theme === 'light' ? 'dark' : 'light';
  save();
  apply();
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (document.documentElement.requestFullscreen) {
      await document.documentElement.requestFullscreen();
    } else {
      alert('Fullscreen is not supported here. Try using browser fullscreen.');
    }
  } catch {
    alert('Fullscreen is not available in this browser.');
  }
}

/* ==========================================================
   4. Web search and quick notes
   ========================================================== */

function searchWeb(event) {
  event.preventDefault();
  const query = $('query').value.trim();

  if (query) {
    const base = SEARCH_ENGINES[data.engine] || SEARCH_ENGINES.google;
    location.href = base + encodeURIComponent(query);
  }
}

function updateEngine(event) {
  data.engine = event.target.value;
  save();
}

function updateNotes(event) {
  data.notes = event.target.value;
  $('saved').textContent = save() ? 'Saved locally' : 'Unable to save';
}

/* ==========================================================
   5. Shared dialog and form helpers
   ========================================================== */

function openModal(title) {
  const modal = $('modal');
  modal.replaceChildren();

  const heading = el('div', 'heading');
  heading.append(el('h2', '', title));

  const close = el('button', 'icon');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close');
  close.innerHTML = icon('close');
  close.onclick = () => $('dialog').close();

  heading.append(close);
  modal.append(heading);

  if (!$('dialog').open) $('dialog').showModal();
  return modal;
}

function field(parent, label, value = '', placeholder = '', type = 'text') {
  const wrapper = el('div', 'field');
  const input = el('input');
  input.id = 'field-' + Math.random().toString(36).slice(2, 9);
  input.type = type;
  input.value = value;
  input.placeholder = placeholder;

  const caption = el('label', '', label);
  caption.htmlFor = input.id;

  wrapper.append(caption, input);
  parent.append(wrapper);
  return input;
}

/* ==========================================================
   6. Add, edit or remove a shortcut
   ========================================================== */

function manage(kind) {
  const modal = openModal(kind === 'apps' ? 'Manage applications' : 'Manage quick links');
  modal.append(el('p', 'notice', 'Shortcuts are saved in this browser, not published to Cloudflare.'));

  const list = el('div', 'edit-list');

  for (const item of data[kind]) {
    const row = el('div', 'edit-row');
    row.append(el('span', '', item.name), btn('Edit', () => editItem(kind, item.id)));
    list.append(row);
  }

  const actions = el('div', 'actions');
  actions.append(btn('Add shortcut', () => editItem(kind), 'primary'));

  modal.append(list, actions);
}

function editItem(kind, id) {
  const existing = data[kind].find(item => item.id === id);
  const modal = openModal(existing ? 'Edit shortcut' : 'Add shortcut');
  const name = field(modal, 'Name', existing?.name || '', 'Example: Jellyfin');
  const url = field(modal, 'Website or service URL', existing?.url || '', 'https://example.com');

  modal.append(el('p', 'notice', 'Use the full HTTP or HTTPS address. A link does not bypass authentication or make your server public.'));

  const error = el('p', 'error');
  error.setAttribute('role', 'alert');
  modal.append(error);

  const actions = el('div', 'actions');

  function removeItem() {
    if (confirm('Remove ' + existing.name + '?')) {
      data[kind] = data[kind].filter(item => item.id !== id);
      save();
      renderTiles();
      manage(kind);
    }
  }

  function saveItem() {
    const newName = name.value.trim();
    const newUrl = safeUrl(url.value.trim());

    if (!newName || !newUrl) {
      error.textContent = 'Enter a name and a valid HTTP or HTTPS URL.';
      return;
    }

    if (existing) {
      existing.name = newName;
      existing.url = newUrl;
    } else {
      data[kind].push({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2),
        name: newName,
        url: newUrl,
        icon: 'globe',
        color: '#bda0ff',
      });
    }

    if (!save()) {
      error.textContent = 'Could not save changes in this browser.';
      return;
    }

    renderTiles();
    manage(kind);
  }

  if (existing) actions.append(btn('Remove', removeItem));
  actions.append(btn('Cancel', () => manage(kind)), btn('Save', saveItem, 'primary'));
  modal.append(actions);
  name.focus();
}

/* ==========================================================
   7. Homepage settings
   ========================================================== */

function openSettings() {
  const modal = openModal('Homepage settings');
  const name = field(modal, 'Display name', data.name);
  modal.append(el('p', 'notice', 'Manage application addresses and weather using their own cards.'));

  function resetHomepage() {
    if (confirm('Reset all shortcuts, notes, and preferences on this device?')) {
      data = structuredClone(CONFIG);
      save();
      apply();
      refreshWeather();
      $('dialog').close();
    }
  }

  function saveSettings() {
    data.name = name.value.trim() || 'Gonzo';
    save();
    tick();
    $('dialog').close();
  }

  const actions = el('div', 'actions');
  actions.append(
    btn('Reset homepage', resetHomepage),
    btn('Save settings', saveSettings, 'primary'),
  );
  modal.append(actions);
}

/* ==========================================================
   8. Initialise the dashboard
   Weather is independently initialised in weather.js.
   ========================================================== */

$('settings').innerHTML = icon('settings');
$('full').innerHTML = icon('expand');
$('searchIcon').innerHTML = icon('search');

$('theme').onclick = toggleTheme;
$('full').onclick = toggleFullscreen;
$('search').onsubmit = searchWeb;
$('engine').onchange = updateEngine;
$('notes').oninput = updateNotes;
$('editApps').onclick = () => manage('apps');
$('editLinks').onclick = () => manage('links');
$('settings').onclick = openSettings;

if (!document.fullscreenEnabled) {
  $('full').title = 'Fullscreen may not be supported in this browser';
}

apply();
setInterval(tick, 1000);
