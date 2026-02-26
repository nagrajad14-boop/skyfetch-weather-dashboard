const API_KEY = "5725f314ea97198883b30ae1621d6970";


const cityElement = document.getElementById("city");
const tempElement = document.getElementById("temp");
const descElement = document.getElementById("desc");
const iconElement = document.getElementById("icon");
const messageElement = document.getElementById("message");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

async function getWeather(cityName) {

    if (!cityName) {
        showError("Please enter a city name");
        return;
    }

    showLoading();

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

    try {
        const response = await axios.get(url);
        const data = response.data;

        messageElement.innerHTML = "";

        cityElement.innerText = data.name;
        tempElement.innerText = `Temperature: ${data.main.temp} °C`;
        descElement.innerText = data.weather[0].description;

        const iconCode = data.weather[0].icon;
        iconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    } catch (error) {
        showError("City not found. Please try again.");
    }
}

function showError(msg) {
    messageElement.innerHTML = `<p class="error">${msg}</p>`;
}

function showLoading() {
    messageElement.innerHTML = `<p class="loading">Loading...</p>`;
}

searchBtn.addEventListener("click", () => {
    const cityName = cityInput.value.trim();
    getWeather(cityName);
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value.trim());
    }
});

getWeather("London");