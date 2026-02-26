 const API_KEY = "5725f314ea97198883b30ae1621d6970";
const cityName = "London";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

axios.get(url)
    .then(response => {
        const data = response.data;

        document.getElementById("city").innerText = data.name;
        document.getElementById("temp").innerText = `Temperature: ${data.main.temp} °C`;
        document.getElementById("desc").innerText = data.weather[0].description;

        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        document.getElementById("icon").src = iconUrl;
    })
    .catch(error => {
        console.log("Error:", error);
    });
