
# Weather Watch

Weather Watch is a responsive weather application developed for WEB 125 Responsive Web Frameworks. Users can search for a location to view current weather conditions, hourly temperature and rainfall, and a three-day forecast.

The purpose of this project was to practice working with Vue.js, JavaScript, external APIs, and responsive web design.

## Features

- Search using a city and state or ZIP code.
- View current conditions and daily high and low temperatures.
- View hourly temperatures and rainfall using Chart.js.
- Display a three-day forecast with individual weather cards.
- Save, select, and remove frequently searched locations.
- Automatically change background photographs based on weather conditions.
- Reset the application by clicking the Weather Watch logo.
- Responsive layout for desktop and mobile screens.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Vue.js 3
- Vue Router
- WeatherAPI
- Chart.js and vue-chartjs
- Browser localStorage

## Project Pages

### Home
The Home page allows users to search for a location and view current weather conditions, temperature, and the day's high and low temperatures.

### Hourly
The Hourly page displays temperature and rainfall data using a line chart. Temperatures are shown in Fahrenheit and rainfall in inches.

### 3-Day Forecast
The forecast page displays three individual weather cards. Each card includes the date, weather condition, average temperature, and high and low temperatures.

### Saved Locations
Users can save locations for future searches. Saved locations are stored in the browser using localStorage and remain available when navigating between pages.

## Weather Backgrounds

Weather Watch includes two background photographs that change based on the forecast conditions for the selected location.

Clear or dry weather displays a sunny landscape photograph. Rainy, stormy, or snowy conditions display a rainy photograph.

The background changes automatically when a new location is searched.

## Running the Application

1. Download or clone the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   npm install

4. Create a `.env.local` file in the project folder.
5. Add your WeatherAPI key:

   VUE_APP_WEATHER_API_KEY=your_api_key_here

6. Start the development server:

   npm run serve

7. Open the local address displayed in the terminal.

A free API key is available at https://www.weatherapi.com/.

## Project Experience

Developing Weather Watch helped me improve my understanding of Vue components, JavaScript functions, API requests, and responsive CSS. I also gained experience working with Chart.js to display weather data, using localStorage to save information, and connecting API responses to visual changes in a website.

## Image Credits

The following photographs were obtained from Unsplash and are used as weather-dependent backgrounds.

### Sunny Background

**Photographer:** Cole Ciarlello

**Photo:** A field of tall grass under a cloudy sky

**Source:** https://unsplash.com/photos/a-field-of-tall-grass-under-a-cloudy-sky-QqpFxtRln8A

### Rainy Background

**Photographer:** Raimond Klavins

**Photo:** Water droplets on glass during daytime

**Source:** https://unsplash.com/photos/water-droplets-on-glass-during-daytime-rxm_S9XmK-Y

Both photographs are available under the Unsplash License.

Weather condition icons and weather data are provided by WeatherAPI: https://www.weatherapi.com/.

## Author

Shannon Mayo

WEB 125 — Responsive Web Frameworks
