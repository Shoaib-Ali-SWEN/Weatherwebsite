import React from 'react'
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

function Navbar({ onCurrentLocation, city, setCity, onSearch, dark, setDark }) {
  return (
    <div className='w-full dark:bg-[#444444] flex items-center justify-between md:px-10 h-20'>

      <div className='sm:w-[10%]  md:w-[20%] flex items-start  gap-2'>
       
      <button >
       
          <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" className="sr-only peer" onChange={()=>setDark(!dark)}/>
         
          <div className="w-11 h-6 bg-[#D9D9D9] rounded-full peer after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-black after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
        </label>
        
      </button>
       <span className='text-[15px] place-content-center dark:text-[#FFFF]'>    {dark ? "☀️" : "🌙"}</span>
      </div>


      <div className="w-full sm:w-[80%] md:w-[50%] lg:w-[40%] relative flex items-center">

  <FaSearch
    onClick={onSearch}
    className={`absolute left-4 text-lg cursor-pointer
    ${dark 
      ? "text-white" 
      : "text-black"
    }`}
  />

  <input
    type="search"
    value={city}
    onChange={(e) => setCity(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && onSearch()}
    placeholder="Search your preferred City"
    className={`w-full pl-12 pr-4 py-2 md:py-3 rounded-full border outline-none text-sm md:text-base transition-all duration-300
    ${dark 
      ? "bg-[#363636] text-white border-[#636060]" 
      : "bg-white text-black border-gray-300"
    }`}
  />

</div>


      <div className='sm:w-[20%]  md:w-[30%] flex md:justify-end'>
        <button onClick={onCurrentLocation} className='bg-[#4CBB17] rounded-2xl p-2 sm:w-full md:w-[50%] flex   items-center justify-center sm:text-[15px] gap-2 text-[#FFFFFF]'>
          <FaMapMarkerAlt />
       <span className="hidden md:inline">Current Location</span>
        </button>
      </div>

    </div>
  )
}

export default Navbar
