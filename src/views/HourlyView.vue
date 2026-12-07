
<template>
  <section class="panel">
    <h1>Hourly Weather</h1>

    <p>
      Today's hourly temperature and rainfall forecast.
    </p>

    <p v-if="!weather.data" class="empty">
      Search for a location on the Home page first.
    </p>

    <div v-else>

      <h2>{{ currentLocationLabel() }}</h2>
      <p>{{ currentCountryLabel() }}</p>

      <div class="chart-container">
        <Line
          :data="chartData"
          :options="chartOptions"
        />
      </div>

      <p class="chart-note">
        Temperature is measured in °F.
        Rainfall is measured in inches.
      </p>

    </div>
  </section>
</template>

<script>
import { computed } from 'vue';
import { Line } from 'vue-chartjs';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

import {
  weather,
  currentLocationLabel,
  currentCountryLabel
} from '../weather';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default {
  components: {
    Line
  },

  setup() {

    // Format hours as 1 AM, 2 AM, 3 PM, etc.
    function formatHour(time) {
      const hour = Number(
        time.split(' ')[1].split(':')[0]
      );

      const displayHour = hour % 12 || 12;
      const period = hour >= 12 ? 'PM' : 'AM';

      return displayHour + ' ' + period;
    }

    // Update chart data when a new city is searched.
    const chartData = computed(() => {

      const hours = weather.data
        ? weather.data.forecast.forecastday[0].hour
        : [];

      return {
        labels: hours.map(hour =>
          formatHour(hour.time)
        ),

        datasets: [
          {
            label: 'Temperature (°F)',
            data: hours.map(hour => hour.temp_f),
            borderColor: '#e67e22',
            backgroundColor: '#e67e22',
            yAxisID: 'temperature',
            tension: 0.3
          },
          {
            label: 'Rainfall (inches)',
            data: hours.map(hour => hour.precip_in),
            borderColor: '#2471a3',
            backgroundColor: '#2471a3',
            yAxisID: 'rainfall',
            tension: 0.3
          }
        ]
      };
    });

    // Chart display settings.
    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,

      interaction: {
        mode: 'index',
        intersect: false
      },

      plugins: {
        legend: {
          display: true,
          position: 'top'
        },

        title: {
          display: true,
          text: 'Hourly Temperature and Rainfall'
        }
      },

      scales: {
        x: {
          title: {
            display: true,
            text: 'Time'
          },

          ticks: {
            maxTicksLimit: 12
          }
        },

        temperature: {
          type: 'linear',
          position: 'left',
          title: {
            display: true,
            text: 'Temperature (°F)'
          }
        },

        rainfall: {
          type: 'linear',
          position: 'right',
          min: 0,
          title: {
            display: true,
            text: 'Rainfall (inches)'
          },
          grid: {
            drawOnChartArea: false
          }
        }
      }
    };

    return {
      weather,
      chartData,
      chartOptions,
      currentLocationLabel,
      currentCountryLabel
    };
  }
};
</script>
