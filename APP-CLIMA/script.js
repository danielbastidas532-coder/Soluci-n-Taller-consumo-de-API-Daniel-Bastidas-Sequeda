const inputBox= document.querySelector(".search-bar input");
const searchBtn= document.querySelector(".search-bar button");
const weatherIcon= document.querySelector(".weather-icon");
const weather = document.querySelector(".weather");
const errorMessage = document.querySelector(".error");


async function checkWeather(city) {
    try{
    const apikey= "492f1bc6f47531e290f651c2ccbb2489";
    const apiurl= `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;


    const response = await fetch(apiurl);

    if(!response.ok){
        throw new Error("Ciudad no encontrada");
    }

    const data = await response.json();
    console.log(data);
    updateWeatherUI(data);

}catch(error){
    console.error(error.message);
    weather.style.display = "none"; 
    errorMessage.style.display = "block";
}
};

function updateWeatherUI(data) {
    document.querySelector(".temp").innerHTML = `${Math.round(data.main.temp)}&deg;C`;
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = `${data.main.humidity}%`;
    document.querySelector(".wind").innerHTML = `${data.wind.speed} km/h`;

    const weatherIcons={
        Clear: "images/clear.png",
        Clouds: "images/clouds.png",
        Rain: "images/rain.png",
        /* Drizzle: "images/drizzle.png",
        Mist: "images/mist.png", */
        Snow: "images/snow.png"
    }

    weatherIcon.src = weatherIcons[data.weather[0].main] || "images/rain.png";

    weather.style.display = "block";
    errorMessage.style.display = "none";
}




searchBtn.addEventListener("click", () => {
    checkWeather(inputBox.value);
});

window.onload = () => {
    checkWeather("Medellin");
};