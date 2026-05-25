document.addEventListener("DOMContentLoaded", () =>{

    const cityInput=document.getElementById("city-input");
    const getWeatherBtn=document.getElementById("get-weather-btn");
    const weatherInfo=document.getElementById("weather-info");
    const cityNameDisplay=document.getElementById("city-name");
    const tempratureDisplay=document.getElementById("temperature");
    const descriptionDisplay=document.getElementById("description");
    const errorMessage=document.getElementById("error-message");

    const API_KEY="c98138721ce92c6d131147ec1cdbac35"; //env variable

    getWeatherBtn.addEventListener("click", async () => {
        const city=cityInput.value.trim();
        if(!city) return;

        //it may throw an error
        //server/DB is always in an another continent

        try{
            const weatherData = await fetchWeatherData(city);
            displayWeatherData(weatherData);

        }
        catch(error){
            showError();
        }
    });


async function fetchWeatherData(city){
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    const response=await fetch(url);
    console.log(typeof(response))
    console.log("Resoponse: ",response)

    if(!response.ok){
        throw new Error("City not found.")
    }

    const data= await response.json();
    return data;

}

function displayWeatherData(data){
    console.log(data);
    const {name, main, weather} = data;

    cityNameDisplay.textContent=name;

    //Unlock the Display by accessing the classLists
    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");

    tempratureDisplay.textContent= `Tempreture is: ${main.temp}`
    descriptionDisplay.textContent= `Description: ${weather[0].description}`
}

function showError(){
 
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden");
}




});