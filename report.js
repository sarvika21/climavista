function showWeatherReport() {
  const city = document.getElementById("cityInput").value.trim();
  const reportSection = document.getElementById("reportSection");

  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  // 🛰 Fetch data from your API (you can replace this with a real weather API later)
  fetch("https://api.chucknorris.io/jokes/random")
    .then(response => response.json())
    .then(data => {
      console.log("API Data:", data);

      // For now, just using the API response text as a placeholder “condition”
      let weatherData = {
        name: city,
        temp: 32, // demo value
        humidity: 58, // demo value
        condition: "Sunny", // static for now
        joke: data.value, // using your API data here
        advisory: "",
        crops: []
      };

      // 🌾 Generate advisory & crops based on simple logic
      if (weatherData.condition.toLowerCase().includes("rain")) {
        weatherData.advisory =
          "Rainy conditions — ensure proper drainage and protect crops.";
        weatherData.crops = ["Rice", "Sugarcane", "Jute", "Tea"];
      } else if (weatherData.temp > 35) {
        weatherData.advisory =
          "High temperature — irrigate fields and protect crops from sun.";
        weatherData.crops = ["Millets", "Maize", "Cotton", "Groundnut"];
      } else if (weatherData.temp < 15) {
        weatherData.advisory =
          "Cold weather — cover delicate plants to avoid frost damage.";
        weatherData.crops = ["Wheat", "Barley", "Mustard", "Peas"];
      } else {
        weatherData.advisory =
          "Mild weather — ideal for balanced crop growth.";
        weatherData.crops = ["Paddy", "Vegetables", "Fruits", "Lentils"];
      }

      // 🌤 Update frontend
      reportSection.innerHTML = `
        <h2>City: ${weatherData.name}</h2>
        <p><strong>Temperature:</strong> ${weatherData.temp}°C</p>
        <p><strong>Humidity:</strong> ${weatherData.humidity}%</p>
        <p><strong>Condition:</strong> ${weatherData.condition}</p>

        <div class="advisory">
          <strong>Weather Advisory:</strong>
          <p>${weatherData.advisory}</p>
        </div>

        <div class="crops">
          <strong>Recommended Crops:</strong>
          <ul>${weatherData.crops.map(crop => `<li>${crop}</li>`).join("")}</ul>
        </div>

        <div class="joke">
          <strong>API Response Example:</strong>
          <p>${weatherData.joke}</p>
        </div>
      `;
    })
    .catch(error => {
      console.error("Error fetching data:", error);
      alert("Something went wrong while fetching API data!");
    });
}


