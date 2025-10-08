# Weather App

A simple weather application that allows users to view weather information for their current location or search for any city worldwide.

## Features

- **Your Weather:** Get weather details for your current location using browser geolocation.
- **Search Weather:** Search for weather information by city name.
- **Live Weather Data:** Displays temperature, windspeed, humidity, cloudiness, and weather description.
- **Responsive Design:** Works well on both desktop and mobile devices.
- **Error Handling:** Shows an error image if the city is not found.

## Screenshots

![App Screenshot](assets/not-found.png)

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Edge, etc.)
- Internet connection (to fetch weather data from OpenWeatherMap API)

### Installation

1. Clone or download this repository.
2. Make sure the following files and folders are present:
    - `index.html`
    - `index.js`
    - `style.css`
    - `assets/` (with all images)

### Usage

1. Open `index.html` in your browser.
2. Click **Your Weather** to get weather for your current location (allow location access).
3. Click **Search Weather** to search for any city.

## Project Structure

```
index.html
index.js
style.css
assets/
    cloud.png
    error 404 not found.gif
    favicon.ico
    humidity.png
    loading.gif
    location.png
    not-found.png
    search.png
    wind.png
```

## API

- Uses [OpenWeatherMap API](https://openweathermap.org/api) for weather data.

## Credits

- Weather icons from [OpenWeatherMap](https://openweathermap.org/weather-conditions).
- Country flags from [FlagCDN](https://flagcdn.com/).

## License

This project is for educational purposes.
