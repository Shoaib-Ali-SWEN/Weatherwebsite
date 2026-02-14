import React from 'react'
import { WiSunrise } from "react-icons/wi";

import { MdNavigation } from "react-icons/md";
import { WiRain, WiCloud, WiDaySunny } from "react-icons/wi";

function Foot({ weather, forecast, dark }) {

    if (!weather || !forecast) return  <p className="text-white">Loading...</p>;


    const dailyForecast = forecast.list.filter(item =>
        item.dt_txt.includes("12:00:00")
    )
    const hourlyForecast = forecast.list.slice(0, 8);

  const getI = (weatherMain) => {
         switch (weatherMain) {
             case "Clear":
                 return <WiDaySunny className="text-[30px] sm:text-[10px] md:text-[30px] text-yellow-500" />;
             case "Rain":
                 return <WiRain className="text-[30px] sm:text-[10px] md:text-[30px] text-blue-500" />;
             case "Clouds":
                 return <WiCloud className="text-[30px] sm:text-[10px] md:text-[30px] text-blue-400" />;
             default:
                 return <WiDaySunny className="text-[30px] sm:text-[10px] md:text-[30px] text-amber-500" />;
         }
     };
      const getIcon = (weatherMain) => {
         switch (weatherMain) {
             case "Clear":
                 return <WiDaySunny className="text-[50px] sm:text-10px] md:text-[50px] text-yellow-500" />;
             case "Rain":
                 return <WiRain className="text-[50px] sm:text-10px] md:text-[50px] text-blue-500" />;
             case "Clouds":
                 return <WiCloud className="text-[50px] sm:text-10px] md:text-[50px] text-blue-400" />;
             default:
                 return <WiDaySunny className="text-[50px] sm:text-10px] md:text-[50px] text-amber-500" />;
         }
     };
 
 


    return (
      <div className={`w-full md:px-10 md:flex gap-15 
${dark ? "bg-[#444444] text-white" : "bg-white text-black"}`}>


            <div className='sm:w-full md:w-[30%]  border-[#363636] md:rounded-4xl    bg-[#363636] h-70'>
                <div className='text-center my-3 '>
                    <span className='text-[#FFFF] text-[20px] font-bold   font-[Poppins]'>5 days Forecast</span>
                </div>

                {dailyForecast.slice(0, 5).map((day, i) => (
                    <div className=' text-[#FFFF] font-bold w-full flex space-y-2 '>
                       <div className='w-[33.33%] flex justify-center'>
                         {getI(day.weather[0].main)}
                       </div>
                        <div className='w-[33.33%] text-center'>
                            {new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" })}
                        </div>


                        <div className='w-[33.33%] text-center'>
                            <span>{Math.round(day.main.temp)}
                                °C</span>
                        </div>
                        <div>

                        </div>

                    </div>

                ))


                }

            </div>
            <div className=' sm:w-full md:w-[70%] bg-[#363636] md:rounded-4xl grid  md:grid-cols-8 gap-2 px-8 py-5'>

                {hourlyForecast.map((hour, i) => (
                    <div key={i} className='bg-[#4444] border-2 border-[#373636] rounded-2xl
                flex flex-col items-center justify-center gap-2 py-4'>


                        <span className="font-bold text-[#FFFF]" >
                            {new Date(hour.dt_txt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                            })}
                        </span>
                        {getIcon(hour.weather[0].main)}
                        <span className='text-[#FFFF]'>{Math.round(hour.main.temp)}°C</span>
                        <span className="text-sm text-[#FFFF] font-bold">{hour.wind.speed} km/h</span>
 
                    </div>
                ))

                }
            </div>
        </div>
    )
}

export default Foot