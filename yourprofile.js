document.addEventListener("DOMContentLoaded", () => {
  console.log("Profile page loaded");

  // ✅ Get logged-in user
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const savedWeather = JSON.parse(localStorage.getItem("lastWeatherData"));

  console.log("User:", user);
  console.log("Weather Data:", savedWeather);

  // ✅ If user not found, show message or redirect
  if (!user) {
    alert("Please log in first!");
    window.location.href = "index.html";
    return;
  }

  // ✅ Display user info
  document.getElementById("userName").innerText = user.name;
  document.getElementById("email").innerText = user.email;
  document.getElementById("cityName").innerText = savedWeather?.city || user.city;

  // ✅ Display weather
  if (savedWeather) {
    document.getElementById("cityWeather").innerText =
      `${savedWeather.condition}, ${savedWeather.temp}°C, Humidity: ${savedWeather.humidity}%`;
  } else {
    document.getElementById("cityWeather").innerText = "No recent weather data.";
  }

  // ✅ Crop list
  const crops = savedWeather?.crops || ["Paddy", "Vegetables", "Fruits", "Lentils"];
  document.getElementById("cropList").innerHTML = crops
    .map((crop, i) => `<li><strong>Crop ${i + 1}:</strong> ${crop}</li>`)
    .join("");

  // ✅ Advisory
  document.getElementById("advisoryText").innerText =
    savedWeather?.advisory || "Mild weather — ideal for balanced crop growth.";

  // ✅ Crop progress bars
  const progressContainer = document.getElementById("progressContainer");
  progressContainer.innerHTML = `
    <div class="progress-item">
      <label>${crops[0]}</label>
      <div class="progress-bar"><div class="progress" style="width: 80%;"></div></div>
      <p>80% - Near Harvest</p>
    </div>
    <div class="progress-item">
      <label>${crops[1]}</label>
      <div class="progress-bar"><div class="progress" style="width: 60%;"></div></div>
      <p>60% - Mid Growth</p>
    </div>
    <div class="progress-item">
      <label>${crops[2]}</label>
      <div class="progress-bar"><div class="progress" style="width: 45%;"></div></div>
      <p>45% - Early Growth</p>
    </div>
    <div class="progress-item">
      <label>${crops[3]}</label>
      <div class="progress-bar"><div class="progress" style="width: 80%;"></div></div>
      <p>80% - Near Harvest</p>
    </div>
  `;
});
