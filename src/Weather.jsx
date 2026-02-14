import React, { useEffect, useState } from 'react'

import {
    WiSunrise,
    WiSunset,
    WiDaySunny,
    WiHumidity,
    WiStrongWind,
    WiBarometer,
    WiRain,
    WiCloud
} from "react-icons/wi";


function Weather({ weather, loading, dark }) {
    const [currentTime, setCurrentTime] = useState(
        new Date().toLocaleTimeString()
    );




    if (loading || !weather) return <p className="text-white">Loading...</p>;

const getCityTime = () => {
    
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;

   
    const cityTime = new Date(utc + weather.timezone * 1000);

    return cityTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const getCityDate = () => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const cityDate = new Date(utc + weather.timezone * 1000);

    return cityDate.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });
}
const formatTime = (unixTime, timezoneOffset) => {
  const date = new Date((unixTime + timezoneOffset) * 1000);
  return date.toUTCString().slice(17, 22);
};

const sunrise = formatTime(weather.sys.sunrise, weather.timezone);
const sunset = formatTime(weather.sys.sunset, weather.timezone);





    const getIcon = (weatherMain) => {
        switch (weatherMain) {
            case "Clear":
                return <WiDaySunny className="text-[100px] sm:text-[140px] md:text-[180px] text-yellow-500" />;
            case "Rain":
                return <WiRain className="text-[100px] sm:text-[140px] md:text-[180px] text-blue-500" />;
            case "Clouds":
                return <WiCloud className="text-[100px] sm:text-[140px] md:text-[180px] text-blue-400" />;
            default:
                return <WiDaySunny className="text-[100px] sm:text-[140px] md:text-[180px] text-amber-500" />;
        }
    };



    return (
        <div className={`w-full md:flex md:px-20 justify-between md:gap-20 md:my-10 
${dark ? "bg-[#444444] text-white" : "bg-white text-black"}`}>

            <div className='sm:w-[90%]  md:w-[30%]  border-2 border-[#363636] text-[#FFFF] bg-[#363636] md:rounded-4xl  '>
                <p className='font-bold text-[30px] text-center font-[Poppins] pt-10'> {weather.name}</p>
                <div className=' font-[Poppins] py-7'>
                    <h2 className='font-bold text-center text-[30px] font-[Poppins]'>
                        {getCityTime()}

                    </h2>
                    <p className='text-[20px] py-2 text-center'>{getCityDate()} </p>
                </div >
            </div>
            <div className='md:w-[70%] flex bg-[#363636] border-2 md:rounded-4xl text-[#FFFF] border-[#363636] '>
                <div className=' w-[33.3%] text-center'>
                    <h2 className='text-[#FFFF]  sm:text-[30px] md:text-[60px] font-bold font-[Poppins]'>{Math.round(weather.main.temp)}°C</h2>
                    <p className='text-[18px] font-[Poppins] '>Feel like      {Math.round(weather.main.feels_like)}°C</p>
                    <div className='py-7'>
                        <div className="flex items-center justify-center gap-2  text-yellow-400">
                            <WiSunrise size={30} />
                            <span className="font-['Poppins'] ">Sunrise: {sunrise} </span>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-orange-500">
                            <WiSunset size={30} />
                            <span className="font-['Poppins']">Sunset: {sunset}</span>
                        </div>
                    </div>

                </div>
                <div className='w-[33.3%] text-center place-items-center'>
                    <div className="text-[200px] text-yellow-400 flex justify-center">
                        {getIcon(weather.weather[0].main)}
                    </div>
                    <p>{weather.weather[0].main}</p>
                </div>

                <div className="w-[33.33%] grid grid-cols-2 gap-6 px-5 py-5">

                    <div className="flex flex-col items-center">
                        <WiHumidity size={35} />

                        <span className='text-center'>{weather.main.humidity}% <br />Humidity</span>
                    </div>

                    <div className="flex flex-col items-center text-gray-300">
                        <WiStrongWind size={35} />
                        <span className='text-center'>{weather.wind.speed} km/h Wind</span>


                    </div>

                    <div className="flex flex-col items-center text-gray-300">
                        <WiBarometer size={35} />

                        <span className='text-center sm:text-[10px] md:text-[18px]'>{weather.main.pressure} hPa Pressure</span>
                    </div>

                    <div className="flex flex-col items-center text-[#FFFFF]">
                        <WiDaySunny size={35} />
                        <span className='py-3'>{weather.weather[0].main}</span>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Weather