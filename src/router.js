import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from './views/HomeView.vue';
import HourlyView from './views/HourlyView.vue';
import ForecastView from './views/ForecastView.vue';

// Hash history works with GitHub Pages without special server settings.
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/hourly', component: HourlyView },
    { path: '/forecast', component: ForecastView },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
});
