
<template>
  <div class="forecast-page">

    <div class="forecast-page-heading">
      <h1>3-Day Forecast</h1>

      <p>
        See today's forecast and the next two days.
      </p>

      <div v-if="weather.data">
        <h2>{{ currentLocationLabel() }}</h2>
        <p>{{ currentCountryLabel() }}</p>
      </div>
    </div>

    <p v-if="!weather.data" class="empty">
      Search for a location on the Home page first.
    </p>

    <div v-else class="forecast-grid">

      <article
        v-for="day in weather.data.forecast.forecastday"
        :key="day.date"
        class="forecast-card"
      >

        <h3 class="forecast-card-header">
          {{ formatDate(day.date) }}
        </h3>

        <div class="forecast-card-body">

          <img
            :src="'https:' + day.day.condition.icon"
            :alt="day.day.condition.text"
            width="80"
            height="80"
          >

          <p class="forecast-condition">
            {{ day.day.condition.text }}
          </p>

          <p class="forecast-temperature">
            {{ Math.round(day.day.avgtemp_f) }}°F
          </p>

          <p class="forecast-high-low">
            <span>
              High: {{ Math.round(day.day.maxtemp_f) }}°F
            </span>

            <span>
              Low: {{ Math.round(day.day.mintemp_f) }}°F
            </span>
          </p>

        </div>
      </article>

    </div>
  </div>
</template>

<script>
import {
  weather,
  currentLocationLabel,
  currentCountryLabel
} from '../weather';

export default {
  setup() {

    function formatDate(date) {
      return new Date(
        date + 'T12:00:00'
      ).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
      });
    }

    return {
      weather,
      currentLocationLabel,
      currentCountryLabel,
      formatDate,
      Math
    };
  }
};
</script>
