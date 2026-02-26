const API_KEY = "YOUR_API_KEY_HERE";

function WeatherApp() {

    // Store DOM references (IMPORTANT)
    this.cityElement = document.getElementById("city");
    this.tempElement = document.getElementById("temp");
    this.descElement = document.getElementById("desc");
    this.iconElement = document.getElementById("icon");
    this.messageElement = document.getElementById("message");
    this.forecastElement = document.getElementById("forecast");

    this.searchBtn = document.getElementById("searchBtn");
    this.cityInput = document.getElementById("cityInput");
}

WeatherApp.prototype.init = function () {

    this.showWelcome();

    this.searchBtn.addEventListener("click", this.handleSearch.bind(this));

    this.cityInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            this.handleSearch();
        }
    });
};

WeatherApp.prototype.handleSearch = function () {

    const cityName = this.cityInput.value.trim();

    if (!cityName) {
        this.showError("Please enter a city name");
        return;
    }

    this.getWeather(cityName);
};

WeatherApp.prototype.getWeather = async function (cityName) {

    this.showLoading();

    const weatherURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

    const forecastURL =
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`;

    try {

        const [weatherResponse, forecastResponse] =
            await Promise.all([
                axios.get(weatherURL),
                axios.get(forecastURL)
            ]);

        const weatherData = weatherResponse.data;
        const forecastData = forecastResponse.data;

        this.displayWeather(weatherData);
        this.displayForecast(forecastData);

    } catch (error) {
        this.showError("City not found. Please try again.");
    }
};

WeatherApp.prototype.displayWeather = function (data) {

    this.messageElement.innerHTML = "";
    this.forecastElement.innerHTML = "";

    this.cityElement.innerText = data.name;
    this.tempElement.innerText = `Temperature: ${data.main.temp} °C`;
    this.descElement.innerText = data.weather[0].description;

    const iconCode = data.weather[0].icon;
    this.iconElement.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

WeatherApp.prototype.displayForecast = function (data) {

    const dailyData = this.processForecastData(data.list);

    dailyData.forEach(item => {

        const date = new Date(item.dt_txt);
        const day = date.toLocaleDateString("en-US", { weekday: "long" });

        const icon = item.weather[0].icon;

        this.forecastElement.innerHTML += `
            <div class="forecast-card">
                <h3>${day}</h3>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
                <p>${item.main.temp} °C</p>
                <p>${item.weather[0].description}</p>
            </div>
        `;
    });
};

WeatherApp.prototype.processForecastData = function (list) {

    // Filter forecasts around noon
    const filtered = list.filter(item =>
        item.dt_txt.includes("12:00:00")
    );

    return filtered.slice(0, 5);
};

WeatherApp.prototype.showLoading = function () {

    this.messageElement.innerHTML =
        `<p class="loading">Loading weather data...</p>`;
};

WeatherApp.prototype.showError = function (msg) {

    this.messageElement.innerHTML =
        `<p class="error">${msg}</p>`;
};

WeatherApp.prototype.showWelcome = function () {

    this.messageElement.innerHTML =
        `<p>Search for a city to view weather forecast</p>`;
};

// Create App Instance
const app = new WeatherApp();
app.init();