
<template>
  <div>
    <section class="panel">
      <h1>Check the weather</h1>

      <p>
        Enter a city and state (example: Wilmington, NC)
        or a ZIP code to check the current weather and forecast.
      </p>

      <form
        class="search-form"
        @submit.prevent="searchWeather(weather.searchText)"
      >
        <label for="city-search">
          Location
        </label>

        <div class="input-row">
          <input
            id="city-search"
            v-model="weather.searchText"
            type="search"
            placeholder="City, State or ZIP code"
          >

          <button
            type="submit"
            :disabled="weather.loading"
          >
            {{ weather.loading ? 'Searching...' : 'Search' }}
          </button>
        </div>
      </form>

      <div v-if="weather.data" class="today">

        <div class="today-heading">
          <div>
            <h2>{{ currentLocationLabel() }}</h2>
            <p>{{ currentCountryLabel() }}</p>
            <p>{{ weather.data.current.condition.text }}</p>
          </div>

          <img
            :src="'https:' + weather.data.current.condition.icon"
            :alt="weather.data.current.condition.text"
            width="64"
            height="64"
          >
        </div>

        <p class="big-temp">
          {{ Math.round(weather.data.current.temp_f) }}°F
        </p>

        <p>
          Today's high:
          {{ Math.round(weather.data.forecast.forecastday[0].day.maxtemp_f) }}°F
          · Low:
          {{ Math.round(weather.data.forecast.forecastday[0].day.mintemp_f) }}°F
        </p>

        <button
          type="button"
          class="secondary"
          @click="saveLocation"
        >
          Save this location
        </button>

      </div>

      <div v-else class="empty">
        Your weather results will appear here after you search.
      </div>

    </section>
  </div>
</template>

<script>
import {
  weather,
  searchWeather,
  saveLocation,
  currentLocationLabel,
  currentCountryLabel
} from '../weather';

export default {
  setup() {
    return {
      weather,
      searchWeather,
      saveLocation,
      currentLocationLabel,
      currentCountryLabel,
      Math
    };
  }
};
</script>
