
import { reactive } from 'vue';

const STORAGE_KEY = 'web125-saved-locations';

const states = {
  Alabama: 'AL',
  Alaska: 'AK',
  Arizona: 'AZ',
  Arkansas: 'AR',
  California: 'CA',
  Colorado: 'CO',
  Connecticut: 'CT',
  Delaware: 'DE',
  Florida: 'FL',
  Georgia: 'GA',
  Hawaii: 'HI',
  Idaho: 'ID',
  Illinois: 'IL',
  Indiana: 'IN',
  Iowa: 'IA',
  Kansas: 'KS',
  Kentucky: 'KY',
  Louisiana: 'LA',
  Maine: 'ME',
  Maryland: 'MD',
  Massachusetts: 'MA',
  Michigan: 'MI',
  Minnesota: 'MN',
  Mississippi: 'MS',
  Missouri: 'MO',
  Montana: 'MT',
  Nebraska: 'NE',
  Nevada: 'NV',
  'New Hampshire': 'NH',
  'New Jersey': 'NJ',
  'New Mexico': 'NM',
  'New York': 'NY',
  'North Carolina': 'NC',
  'North Dakota': 'ND',
  Ohio: 'OH',
  Oklahoma: 'OK',
  Oregon: 'OR',
  Pennsylvania: 'PA',
  'Rhode Island': 'RI',
  'South Carolina': 'SC',
  'South Dakota': 'SD',
  Tennessee: 'TN',
  Texas: 'TX',
  Utah: 'UT',
  Vermont: 'VT',
  Virginia: 'VA',
  Washington: 'WA',
  'West Virginia': 'WV',
  Wisconsin: 'WI',
  Wyoming: 'WY',
  'District of Columbia': 'DC'
};

// Format city, state and country names.

function shortState(region) {
  return states[region] || region;
}

function shortCountry(country) {
  if (
    country === 'United States' ||
    country === 'United States of America'
  ) {
    return 'USA';
  }

  return country;
}

function locationLabel(location, includeCountry = true) {
  const parts = [
    location.name,
    shortState(location.region)
  ];

  if (includeCountry) {
    parts.push(shortCountry(location.country));
  }

  return parts.filter(Boolean).join(', ');
}

// Get saved locations from the browser.

function readSaved() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    );

    if (!Array.isArray(saved)) {
      return [];
    }

    return saved
      .map(item => {
        // Keep locations saved by the current app.
        if (
          item &&
          typeof item.id === 'string' &&
          typeof item.label === 'string'
        ) {
          return item;
        }

        // Support locations saved in an older format.
        if (typeof item === 'string') {
          const parts = item.split(',').map(p => p.trim());

          if (
            parts.length === 2 &&
            !isNaN(Number(parts[0])) &&
            !isNaN(Number(parts[1]))
          ) {
            return null;
          }

          return {
            id: item,
            label: locationLabel({
              name: parts[0],
              region: parts[1],
              country: parts.slice(2).join(', ')
            })
          };
        }

        return null;
      })
      .filter(Boolean);

  } catch {
    return [];
  }
}

// Shared data for all three pages.

export const weather = reactive({
  data: null,
  loading: false,
  error: '',
  searchText: '',
  savedLocations: readSaved()
});

// Tracks the newest search or reset.
let requestNumber = 0;

// Search WeatherAPI.

export async function searchWeather(input) {
  const location = String(input || '').trim();

  if (!location) {
    weather.error =
      'Please enter a city and state or ZIP code.';
    return;
  }

  const parts = location.split(',').map(p => p.trim());

  // Examples: Wilmington, NC or Raleigh, North Carolina.
  const isCityState =
    parts.length === 2 &&
    parts[0] !== '' &&
    parts[1] !== '' &&
    isNaN(Number(parts[0])) &&
    isNaN(Number(parts[1]));

  // Accept a 5-digit ZIP code or ZIP+4.
  const isZip =
    /^\d{5}(-\d{4})?$/.test(location);

  // Saved locations use latitude and longitude.
  const isCoordinates =
    parts.length === 2 &&
    parts[0] !== '' &&
    parts[1] !== '' &&
    !isNaN(Number(parts[0])) &&
    !isNaN(Number(parts[1]));

  if (!isCityState && !isZip && !isCoordinates) {
    weather.error =
      'Please enter both city and state (example: Wilmington, NC) or a ZIP code.';
    return;
  }

  const apiKey = process.env.VUE_APP_WEATHER_API_KEY;

  if (!apiKey) {
    weather.error =
      'WeatherAPI key is missing. Check .env.local.';
    return;
  }

  const thisRequest = ++requestNumber;

  weather.loading = true;
  weather.error = '';

  try {
    const url =
      'https://api.weatherapi.com/v1/forecast.json' +
      '?key=' + encodeURIComponent(apiKey) +
      '&q=' + encodeURIComponent(location) +
      '&days=3&aqi=no&alerts=no';

    const response = await fetch(url);
    const result = await response.json();

    // Ignore results from an older or reset search.
    if (thisRequest !== requestNumber) {
      return;
    }

    if (!response.ok || result.error) {
      throw new Error(
        result.error?.message ||
        'Unable to load the weather.'
      );
    }

    weather.data = result;

  } catch (error) {
    if (thisRequest === requestNumber) {
      weather.error =
        error.message || 'Please try searching again.';
    }

  } finally {
    if (thisRequest === requestNumber) {
      weather.loading = false;
    }
  }
}

// Display the searched location.

export function currentLocationLabel() {
  if (!weather.data) {
    return '';
  }

  return locationLabel(weather.data.location, false);
}

export function currentCountryLabel() {
  if (!weather.data) {
    return '';
  }

  return shortCountry(weather.data.location.country);
}

// Save the selected location.

export function saveLocation() {
  if (!weather.data) {
    return;
  }

  const location = weather.data.location;

  const place = {
    id: location.lat + ',' + location.lon,
    label: locationLabel(location)
  };

  const existing = weather.savedLocations.findIndex(
    item =>
      item.id === place.id ||
      item.label === place.label
  );

  if (existing === -1) {
    weather.savedLocations.push(place);
  } else {
    weather.savedLocations[existing] = place;
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(weather.savedLocations)
  );
}

// Remove a saved location.

export function removeLocation(place) {
  weather.savedLocations = weather.savedLocations.filter(
    item => item.id !== place.id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(weather.savedLocations)
  );
}

export function savedLabel(place) {
  return place.label;
}

// Choose the background using today's forecast.

export function weatherBackground() {
  if (!weather.data) {
    return 'clear';
  }

  const forecast =
    weather.data.forecast.forecastday[0].day;

  const condition =
    forecast.condition.text.toLowerCase();

  if (
    condition.includes('rain') ||
    condition.includes('storm') ||
    condition.includes('snow') ||
    condition.includes('shower') ||
    condition.includes('drizzle') ||
    condition.includes('thunder') ||
    condition.includes('sleet')
  ) {
    return 'rainy';
  }

  return 'clear';
}

// Reset the weather without deleting saved locations.

export function resetWeather() {
  requestNumber++;

  weather.data = null;
  weather.error = '';
  weather.loading = false;
  weather.searchText = '';
}
