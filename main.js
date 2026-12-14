
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = 'fd48bdf8a8b87b3c140f17625f4e2d57';

const input = document.getElementById('input');
const btn = document.querySelector('.btn');

const getWeatherHelpers = (query) => {
    fetch(`${API_URL}?${query}&appid=${API_KEY}&units=metric`)
        .then((resp) => {
            if (!resp.ok) {
                throw new Error('City not found!');
            }
            return resp.json();
        })
        .then((data) => {

            document.getElementById('city').innerText = `⌈${data.name}⌋`;
            document.getElementById('country').innerText = `⌈${data.sys.country}⌋`;
            document.getElementById('temp').innerText = `℃:${Math.round(data.main.temp)}`;

        })
        .catch((error) => {
            console.log(error);
            document.getElementById('errorMessage').innerText = 'City not found!';
        });
};


(function () {
    window.navigator.geolocation.getCurrentPosition((position) => {
        const {
            coords: { latitude, longitude }
        } = position;

        getWeatherHelpers(`lat=${latitude}&lon=${longitude}`);
    });
})();

const getWeatherData = () => {

    const cityName = input.value.trim();

    if (cityName) {
        document.getElementById('errorMessage').innerText = '';

        getWeatherHelpers(`q=${encodeURIComponent(cityName)}`);

        input.value = '';
    }
};


btn.addEventListener('click', getWeatherData);


input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        getWeatherData();
    }
});
