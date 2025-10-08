// console.log("hello mahesh");

const API_KEY="d1845658f92b31c64bd94f06f7188c9c";
const API_KEY2="30b186abedbf7febdd452a61675aad12"
// let lat=15.333;
// let lon=74.0833;

// function renderWeatherInfo(data){
//         let newPara=document.createElement('p');
//         // to extract data from json file
//         newPara.textContent=`${data?.main?.temp.toFixed(2)} °C`;
//         document.body.appendChild(newPara);
// }

// async function fetchWeatherDetails() {
//     let city="delhi";
//     try{
//         const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY2}&units=metric`);
//         // const data=await response.text();
//         const data=await response.json();
//         // converts received response into json format
//         console.log("weather data ->", data);

//         renderWeatherInfo(data);
//         // in big mncs they use another separate fun to render data to screen
//         }

//     catch(err){
//         console.log(err);
//     }
    
// }

// async function getCustomWeatherDetails() {
//     try{
//         let lat=17.366;
//         let lon=78.476;

//         const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
//         const data=await response.json();
//         console.log("weather data ->", data);
//     }
//     catch(err){
//         console.log("Error Found:",err);
//     }
// }

// function getLocation(){
//     if(navigator.geolocation){
//         navigator.geolocation.getCurrentPosition(showPosition);
//     }
//     else{
//         console.log("No geolocation support");
//     }
// }

// function showPosition(position){
//     let latitude=position.coords.latitude;
//     let longitude=position.coords.longitude;

//     console.log(latitude);
//     console.log(longitude);
// }


const userTab=document.querySelector("[data-userWeather]");
const searchTab=document.querySelector("[data-searchWeather]");
const userContainer=document.querySelector(".weather-container");
const grantAccessContainer=document.querySelector(".grant-location-container");
const searchForm=document.querySelector("[data-searchForm]");
const loadingScreen=document.querySelector(".loading-container");
const userInfoContainer=document.querySelector(".user-info-container");
const errorPage=document.querySelector(".error_container");

let currentTab=userTab;
currentTab.classList.add("current-tab")

// your location coordinates may be present in your browser by default so we chk if present or not
getFromSessionStorage();

function switchTab(newTab){
    if(newTab!=currentTab){
        currentTab.classList.remove("current-tab");
        currentTab=newTab;
        currentTab.classList.add("current-tab");

        // first we are chking if visible tab is same as clicked tab or not if yes simply return else 
        // make visible the clicked tab to make it visible we have to switch the previous tab off and make the clicked tab visible
        //we know that the visible tab contains class active to display and we are first chking  clicked tab is not visible tab
        // and now the other tab has to be displayed so for now the clicked tab is not visible bcuz active class is not added to its class
        // we have to chk which tab does not have active class added to it and add active class to it and remove the active class from other active tabs
        if(!searchForm.classList.contains("active")){
            userInfoContainer.classList.remove("active")
            grantAccessContainer.classList.remove("active")
            searchForm.classList.add("active");
        }

        else{
            // pehle search tab par tha ,now to active the your weather tab
            searchForm.classList.remove("active");
            userInfoContainer.classList.remove("active");
            // we are at your weather tab,now we have to display your weather tab 
           // chking for any saved coordinates of latitudes ,longitude
            getFromSessionStorage();
        }
    }
}

userTab.addEventListener("click",()=>{
    switchTab(userTab);
})

searchTab.addEventListener("click",()=>{
    switchTab(searchTab);
})

function getFromSessionStorage(){
    const localCoordinates=sessionStorage.getItem("user-coordinates");
    if(!localCoordinates){
        //if local coordinates are not found,so we have to grant location
        grantAccessContainer.classList.add("active");
    }

    else{
        const coordinates=JSON.parse(localCoordinates); // JSON.parse() converts JSON strings to js objects, while JSON.stringify() converts js objects to JSON strings
        fetchUserWeatherInfo(coordinates); // function returns weather by api call
    }
}

async function fetchUserWeatherInfo(coordinates){
    const {lat,lon}=coordinates;
    // make grant container invisible
    grantAccessContainer.classList.remove("active");
    // make loading screen visible
    loadingScreen.classList.add("active");
    
    // api call
    try{
        const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        const data=await response.json();
        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        renderWeatherInfo(data);
    }

    catch(err){
        // removing loading screen
        loadingScreen.classList.remove("active");
        console.log("Your Error is:",err);
    }
}

function renderWeatherInfo(weatherInfo){
    // first we hav eto fetch the elements
    const cityName=document.querySelector("[data-cityName]");
    const countryIcon=document.querySelector("[data-countryIcon]");
    const weatherDesc=document.querySelector("[data-weatherDesc]");
    const weatherIcon=document.querySelector("[data-weatherIcon]");
    const temperature=document.querySelector("[data-temperature]");
    const windspeed=document.querySelector("[data-windspeed]")
    const humidity=document.querySelector("[data-humidity]")
    const cloudiness=document.querySelector("[data-cloudiness]")

    if(weatherInfo?.name==undefined) {
        errorPage.classList.add("active");
        userInfoContainer.classList.remove("active");
        return ;
    }

    if(errorPage.classList.contains("active")){
        errorPage.classList.remove("active");
    }

    // fetch values from weatherinfo obj and put in elements
    cityName.innerText=weatherInfo?.name;
    countryIcon.src=`https://flagcdn.com/144x108/${weatherInfo?.sys?.country.toLowerCase()}.png`;
    weatherDesc.innerText=weatherInfo?.weather?.[0]?.description;
    weatherIcon.src=`https://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`;
    temperature.innerText=`${weatherInfo?.main?.temp} °C`;
    windspeed.innerText=`${weatherInfo?.wind?.speed} m/s`;
    humidity.innerText=`${weatherInfo?.main?.humidity} %`;
    cloudiness.innerText=`${weatherInfo?.clouds?.all} %`;

}

const grantAccessButton=document.querySelector("[data-grantAccess]");
grantAccessButton.addEventListener("click",getLocation);

function getLocation(){
    if(navigator.geolocation){
            navigator.geolocation.getCurrentPosition(showPosition);
    }
    else{
        // show an alert for no geolocation support available
        alert("No geolocation support");
        console.log("No geolocation support");
    }
}

function showPosition(position){
    const userCoordinates={
        lat:position.coords.latitude,
        lon:position.coords.longitude,
    }

    sessionStorage.setItem("user-coordinates",JSON.stringify(userCoordinates));
    fetchUserWeatherInfo(userCoordinates);
}

let searchInput=document.querySelector("[data-searchInput]")
searchForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    if(searchInput.value==="") return ;

    fetchSearchWeatherInfo(searchInput.value);
})

async function fetchSearchWeatherInfo(city){
    loadingScreen.classList.add("active");
    userInfoContainer.classList.remove("active");
    grantAccessContainer.classList.remove("active");

    try{
        const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY2}&units=metric`);
        const data=await response.json();
        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        renderWeatherInfo(data);
    }

    catch{
        loadingScreen.classList.remove("active");
    }
}



