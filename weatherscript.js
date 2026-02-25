function getWeather() {
  const cityInput = document.getElementById("cityInput");
  const weatherResult = document.getElementById("weatherResult");

  if (!cityInput || !weatherResult) {
    console.error("Missing required HTML elements!");
    alert("Something’s missing in your HTML — check input or result div!");
    return;
  }

  const city = cityInput.value.trim();
  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  console.log("Searching weather for:", city);
  localStorage.setItem("lastSearchedCity", city);

  const apiKey = "8e47f246775865ef4f8e6fc04a56fcf0";
  const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;

  fetch(apiURL)
    .then(response => {
      if (!response.ok) throw new Error("City not found!");
      return response.json();
    })
    .then(data => {
      console.log("Weather API Data:", data);

      const weatherData = {
        name: data.name,
        temp: data.main.temp,
        humidity: data.main.humidity,
        condition: data.weather[0].description,
      };

      // 🌾 Advisory + crop logic
      let advisory = "";
      let crops = [];
      if (weatherData.condition.toLowerCase().includes("rain")) {
        advisory = "Rainy conditions — ensure proper drainage and protect crops.";
        crops = ["Rice", "Sugarcane", "Jute", "Tea"];
      } else if (weatherData.temp > 35) {
        advisory = "High temperature — irrigate fields and protect crops from sun.";
        crops = ["Millets", "Maize", "Cotton", "Groundnut"];
      } else if (weatherData.temp < 15) {
        advisory = "Cold weather — cover delicate plants to avoid frost damage.";
        crops = ["Wheat", "Barley", "Mustard", "Peas"];
      } else {
        advisory = "Mild weather — ideal for balanced crop growth.";
        crops = ["Paddy", "Vegetables", "Fruits", "Lentils"];
      }

      // ✅ Save weather info for profile page
      localStorage.setItem("lastWeatherData", JSON.stringify({
        city: weatherData.name,
        temp: weatherData.temp,
        humidity: weatherData.humidity,
        condition: weatherData.condition,
        advisory,
        crops
      }));

      // ✅ Display weather on the same page
      weatherResult.innerHTML = `
        <h2>City: ${weatherData.name}</h2>
        <p><strong>Temperature:</strong> ${weatherData.temp}°C</p>
        <p><strong>Humidity:</strong> ${weatherData.humidity}%</p>
        <p><strong>Condition:</strong> ${weatherData.condition}</p>

        <div class="advisory">
          <strong>Weather Advisory:</strong>
          <p>${advisory}</p>
        </div>

        <div class="crops">
          <strong>Recommended Crops:</strong>
          <ul>${crops.map(crop => `<li>${crop}</li>`).join("")}</ul>
        </div>
      `;

      console.log("✅ Weather displayed and saved for profile");
    })
    .catch(error => {
      console.error("Error fetching weather data:", error);
      weatherResult.innerHTML = `<p style="color:red;">${error.message}</p>`;
    });
}
