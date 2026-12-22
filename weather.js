'use strict';

/* Weather widget — Open-Meteo API. No API key is required for personal use. */

// Convert Open-Meteo weather codes into display text and icons.
function weatherDescription(code) {
  if (code === 0) return ['Clear', '☀'];
  if (code === 1 || code === 2) return ['Partly cloudy', '⛅'];
  if (code === 3) return ['Overcast', '☁'];
  if (code === 45 || code === 48) return ['Fog', '🌫'];
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ['Snow', '❄'];
  if (code >= 95) return ['Thunderstorms', '⛈'];
  if (code >= 51 && code <= 82) return ['Rain', '🌧'];
  return ['Variable conditions', '☁'];
}

let weatherSeq = 0;

async function refreshWeather() {
  const sequence = ++weatherSeq;
  const place = data.location;

  if (!place) {
    $('place').textContent = 'Set your location';
    $('temp').textContent = '—°';
    $('condition').textContent = 'Choose a town';
    $('weatherIcon').textContent = '☁';
    $('weatherDetails').textContent = 'Local forecast at a glance.';
    return;
  }

  $('place').textContent = place.name;
  $('temp').textContent = '—°';
  $('condition').textContent = 'Loading forecast…';
  $('weatherDetails').textContent = '';

  try {
    const params = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      current: 'temperature_2m,weather_code,apparent_temperature,wind_speed_10m',
      timezone: 'auto',
      wind_speed_unit: 'mph',
    });

    const response = await fetch('https://api.open-meteo.com/v1/forecast?' + params, {
      signal: AbortSignal.timeout(12000),
    });

    if (!response.ok) throw new Error('Forecast unavailable');
    const { current } = await response.json();

    // Ignore an outdated response if the user has changed location.
    if (sequence !== weatherSeq) return;

    const [condition, emoji] = weatherDescription(current.weather_code);
    $('temp').textContent = Math.round(current.temperature_2m) + '°';
    $('condition').textContent = condition;
    $('weatherIcon').textContent = emoji;
    $('weatherDetails').textContent =
      'Feels like ' + Math.round(current.apparent_temperature) +
      '° · Wind ' + Math.round(current.wind_speed_10m) + ' mph';
  } catch {
    if (sequence !== weatherSeq) return;
    $('condition').textContent = 'Weather unavailable';
    $('weatherDetails').textContent = 'Check your connection or try again later.';
  }
}

// Search for a town and save the selected location in browser preferences.
function openWeatherSettings() {
  const modal = openModal('Weather location');
  const input = field(modal, 'Town or city', data.location?.name?.split(',')[0] || '', 'Example: Peterborough');
  const results = el('div', 'results');
  results.setAttribute('aria-live', 'polite');

  let searchId = 0;

  async function findLocation() {
    const name = input.value.trim();

    if (name.length < 2) {
      results.textContent = 'Enter a town or city.';
      return;
    }

    const id = ++searchId;
    results.textContent = 'Finding places…';

    try {
      const params = new URLSearchParams({ name, count: 6, language: 'en', format: 'json' });
      const response = await fetch('https://geocoding-api.open-meteo.com/v1/search?' + params, {
        signal: AbortSignal.timeout(12000),
      });

      if (!response.ok) throw new Error('Location search unavailable');
      const { results: places = [] } = await response.json();

      if (id !== searchId) return;
      results.replaceChildren();

      for (const place of places) {
        const label = [place.name, place.admin1, place.country].filter(Boolean).join(', ');
        results.append(btn(label, () => {
          data.location = {
            name: label,
            latitude: place.latitude,
            longitude: place.longitude,
          };
          save();
          refreshWeather();
          $('dialog').close();
        }));
      }

      if (!places.length) results.textContent = 'No matching places found.';
    } catch {
      if (id === searchId) results.textContent = 'Could not load places. Please try again.';
    }
  }

  function clearLocation() {
    data.location = null;
    save();
    refreshWeather();
    $('dialog').close();
  }

  const actions = el('div', 'actions');
  if (data.location) actions.append(btn('Clear location', clearLocation));
  actions.append(btn('Find location', findLocation, 'primary'));

  modal.append(actions, results, el('p', 'notice',
    'Searching uses Open-Meteo. Your chosen location is saved in this browser.'));

  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      findLocation();
    }
  });

  input.focus();
}

$('weatherSetup').onclick = openWeatherSettings;
refreshWeather();
setInterval(refreshWeather, WEATHER_REFRESH_MS);
