🌦️ Live Weather Dashboard

A responsive web app that shows the current weather and a 5-day forecast for a searched city, built with HTML, CSS and JavaScript.

Features
Current temperature, condition, humidity and wind speed
5-day forecast with daily high and low temperatures
Weather icons based on weather codes
Search input validation
Loading and error messages (invalid input, city not found, server or network errors)
Mobile-friendly layout
Tech Stack
HTML5
CSS3
JavaScript (Fetch API, async/await, DOM manipulation)
Open-Meteo API for geocoding and weather data (no API key needed for non-commercial use)
Project Structure
├── index.html    # Page structure
├── style.css     # Styling
├── script.js     # API calls, validation and rendering
└── README.md
<img width="1360" height="633" alt="Screenshot 2026-12-08 154741" src="https://github.com/user-attachments/assets/8167fb45-2f33-49e6-a5df-64198a6a518e" />

How to Run
Clone or download this repository.
Open index.html in a web browser.
Enter a city name and click Search.

An internet connection is required.

How It Works
The city name is validated.
The geocoding API converts it into latitude and longitude.
The forecast API returns the weather for that location.
JavaScript creates the page elements and displays the results.
What I Learned
Working with asynchronous APIs using fetch and async/await
Handling errors and loading states
Rendering live data dynamically in the DOM
Credits

Weather data by Open-Meteo.com.

Author

Nethra Kumar 3rd-year B.E. Computer Science and Engineering student
