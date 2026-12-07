
<template>
  <div
    class="app-shell"
    :class="'sky-' + weatherBackground()"
  >
    <div class="page-container">

      <header class="site-header">

        <RouterLink
          to="/"
          class="brand"
          @click="resetWeather"
        >
          <span aria-hidden="true">☀</span>
          Weather Watch
        </RouterLink>

        <nav aria-label="Main navigation">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/hourly">Hourly</RouterLink>
          <RouterLink to="/forecast">3-Day Forecast</RouterLink>
        </nav>

      </header>

      <main>

        <p
          v-if="weather.error"
          class="message error"
          role="alert"
        >
          {{ weather.error }}
        </p>

        <p
          v-if="weather.loading"
          class="message"
          role="status"
        >
          Loading weather…
        </p>

        <!-- Displays the current page -->
        <RouterView />

        <!-- Appears once on every page -->
        <section class="panel">
          <h2>Saved locations</h2>

          <p v-if="!weather.savedLocations.length">
            You haven't saved any locations yet.
          </p>

          <ul v-else class="saved-list">
            <li
              v-for="place in weather.savedLocations"
              :key="place.id"
            >
              <button
                type="button"
                class="location-button"
                @click="searchWeather(place.id)"
              >
                {{ savedLabel(place) }}
              </button>

              <button
                type="button"
                class="remove-button"
                @click="removeLocation(place)"
                :aria-label="'Remove saved location ' + savedLabel(place)"
              >
                Remove
              </button>
            </li>
          </ul>

        </section>
      </main>

      <footer>
        Weather information provided by
        <a
          href="https://www.weatherapi.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          WeatherAPI.com
        </a>.
      </footer>

    </div>
  </div>
</template>

<script>
import {
  weather,
  weatherBackground,
  searchWeather,
  removeLocation,
  savedLabel,
  resetWeather
} from './weather';

export default {
  setup() {
    return {
      weather,
      weatherBackground,
      searchWeather,
      removeLocation,
      savedLabel,
      resetWeather
    };
  }
};
</script>
