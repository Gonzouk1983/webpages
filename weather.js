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
  const place = CONFIG.location;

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

    // Ignore an outdated response if a newer refresh has started.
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

refreshWeather();
setInterval(refreshWeather, WEATHER_REFRESH_MS);
