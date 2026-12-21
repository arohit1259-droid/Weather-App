const apiKey ="632ace8eb59d019daef3c99e54e66e39";
const apiUrl ="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox =document.querySelector(".search input");
const searchBtn =document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon")

async function checkWeather(city) {
    const response =await fetch(apiUrl +city +`&appid=${apiKey}`);
     
    if(response.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";

    }
    else{
        var data =await response.json();
    console.log( data);
  
       console.log(data.weather[0].main);
      console.log(weatherIcon.src);
     
     document.querySelector(".city").innerHTML = data.name;
     document.querySelector(".temp").innerHTML = Math.round(data.main.temp) +"°c";
     document.querySelector(".humidity").innerHTML =data.main.humidity+"%";
     document.querySelector(".wind").innerHTML =data.wind.speed +" km/h";
     
     let condition = data.weather[0].main;

     console.log("Weather:", condition);

     switch(condition) {
      case "Clouds":
        weatherIcon.src = "./assest/clouds.png";
        break;

     case "Clear":
        weatherIcon.src = "./assest/clear.png";
        break;

     case "Rain":
        weatherIcon.src = "./assest/rain.png";
        break;

     case "Drizzle":
        weatherIcon.src = "./assest/drizzle.png";
        break;

    case "Mist":
    case "Haze":
    case "Fog":
        weatherIcon.src = "./assest/mist.png";
        break;

    default:
        weatherIcon.src = "./assest/clouds.png";
}

document.querySelector(".weather").style.display ="block" 
 document.querySelector(".error").style.display = "none";
    }





    //  if(data.weather[0].main == "Clouds"){
    //         weatherIcon.src = "./assest/clouds.png";
    //  }

    //  else if(data.weather[0].main =="Clear"){
    //       weatherIcon.src = "./assest/clear.png";
    //  }

    //   else if(data.weather[0].main =="Rain"){
    //    weatherIcon.src = "./assest/rain.png";
    //  }  
    //   else if(data.weather[0].main =="Drizzle"){
    //    weatherIcon.src = "./assest/drizzle.png";

    //  } 
     
    //  else if(data.weather[0].main =="Mist"){
    //    weatherIcon.src = "./assest/mist.png"
    //  } 


}
//  searchBtn.addEventListener("click", () =>{
//      checkWeather(searchBox.value);
//  })
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Search weather by pressing Enter
searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});


