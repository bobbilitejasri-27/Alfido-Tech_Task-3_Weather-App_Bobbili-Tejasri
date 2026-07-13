const apiKey = "2edd4172697f3137652ed3f63fe8c271";
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherCard = document.getElementById('weatherCard');
const loading = document.getElementById('loading');
const error = document.getElementById('error');

searchBtn.addEventListener('click', getWeather);
cityInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') getWeather();
});

function getWeather() {
    const city = cityInput.value.trim();
    if(city === '') return;

    loading.classList.add('active');
    error.style.display = 'none';
    weatherCard.classList.remove('active');

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
   .then(response => response.json())
   .then(data => {
        if(data.cod === '404') {
            throw new Error('City not found');
        }
        displayWeather(data);
    })
   .catch(err => {
        loading.classList.remove('active');
        error.style.display = 'block';
        error.textContent = 'City not found! Please try again.';
    });
}

function displayWeather(data) {
    loading.classList.remove('active');

    document.getElementById('cityName').textContent = data.name + ', ' + data.sys.country;
    document.getElementById('temperature').textContent = Math.round(data.main.temp) + '°C';
    document.getElementById('description').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = data.main.humidity + '%';
    document.getElementById('wind').textContent = data.wind.speed + ' m/s';

    const iconCode = data.weather[0].icon;
    document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherCard.classList.add('active');
}