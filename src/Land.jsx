import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Weather from './Weather'
import Foot from './Foot'

function Land() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [forecast, setForecast] = useState(null);
  const [coords, setCoords] = useState({ lat: null, lon: null });
  const [city, setCity]=useState("")
  const [dark, setDark]=useState(false)
  const API_KEY = "5d0701e5325907a757632df606086072";
  const CITY = "Athens";



  const fetchWeather = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&appid=${API_KEY}`

      )
      const data = await res.json();
      setWeather(data);
      setLoading(false);
    } catch (error) {
      console.log(error);

    }


  }

  const fetchForcast = async () => {
    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${CITY}&units=metric&appid=${API_KEY}`
      )
      const data = await res.json()
      setForecast(data)


    } catch (error) {
      console.log(error);
    }
  }
useEffect(() => {
  setLoading(true);
  fetchWeather();
  fetchForcast();
}, []);

  const fetchWeatherByCoords = async (lat, lon) => {
    try{
    const reweather = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`)
    const weatherData = await reweather.json();
    setWeather(weatherData);
    const resForecsat = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    )
    const forCastData=await resForecsat.json();
    setForecast(forCastData);
    setLoading(false);



  }catch(error){
console.log(error);
  }
  };
  const handleLocation=()=>{

    if( navigator.geolocation){
      navigator.geolocation.getCurrentPosition(
        (position)=>{
          const{latitude, longitude}=position.coords;
          setCoords({ lat: latitude, lon: longitude });
          fetchWeatherByCoords(latitude, longitude);
        },(error)=>{
      console.log("Error geting loction",error);
      alert("Could not get your location. Please allow location access.");
    }
      )
    }else{alert("Geolocation is not supported by this browser.");}
 
 

  };
  const fetchWeatherByCity = async (cityName) => {
  if (!cityName.trim()) return;

  try {
    setLoading(true);

    const resWeather = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
    );
    const weatherData = await resWeather.json();
    setWeather(weatherData);

    const resForecast = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=${API_KEY}`
    );
    const forecastData = await resForecast.json();
    setForecast(forecastData);

    setCity("");
    setLoading(false);
  } catch (error) {
    alert("City not found");
    setLoading(false);
  }
};
 const handleSearch = () => {
    if (city.trim() === "") return;
    fetchWeatherByCity(city);
    
  };
  
  return (
  <div className={`${dark ? "bg-[#444444]" : "bg-white"} w-full `}>


<Navbar
  onCurrentLocation={handleLocation}
  city={city}
  setCity={setCity}
  onSearch={handleSearch}
  dark ={dark}
  setDark={setDark}
/>


      <Weather weather={weather} loading={loading} dark={dark} />
      <Foot weather={weather} forecast={forecast} dark={dark} />
    </div>
  )
}

export default Land