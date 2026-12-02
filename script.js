const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const message = document.getElementById("message");
const current = document.getElementById("current");
const forecast = document.getElementById("forecast");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (city) getWeather(city);
});

async function getWeather(city) {
  message.textContent = "Loading...";
  current.classList.add("hidden");
  forecast.innerHTML = "";

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    if (!geoData.results) {
      message.textContent = "City not found";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
    const res = await fetch(url);
    const data = await res.json();

    showCurrent(name, country, data.current);
    showForecast(data.daily);
    message.textContent = "";
  } catch (error) {
    message.textContent = "Something went wrong. Try again.";
  }
}

function showCurrent(name, country, c) {
  document.getElementById("city-name").textContent = `${name}, ${country}`;
  document.getElementById("temp").textContent = `Temperature: ${c.temperature_2m} °C`;
  document.getElementById("humidity").textContent = `Humidity: ${c.relative_humidity_2m} %`;
  document.getElementById("wind").textContent = `Wind: ${c.wind_speed_10m} km/h`;
  current.classList.remove("hidden");
}

function showForecast(d) {
  for (let i = 0; i < 5; i++) {
    const div = document.createElement("div");
    div.className = "day";
    div.innerHTML = `<h3>${d.time[i]}</h3><p>Max: ${d.temperature_2m_max[i]} °C</p><p>Min: ${d.temperature_2m_min[i]} °C</p>`;
    forecast.appendChild(div);
  }
}