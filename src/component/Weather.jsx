import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import searc from '../assets/searc.png'
import clear from '../assets/clear.png'
import humidity from '../assets/humidity.png'
import wind from '../assets/wind.png'
import cloud from '../assets/cloud.png'
import rain from '../assets/rain.png'
import snow from '../assets/snow.png'
import drizzle from '../assets/drizzle.png'
const Weather = () => {
const inputRef = useRef()    
const [weatherData , setWeatherData]=useState(false)
const allIcon = {
    "01d":clear,
    "01n":clear,
    "02d":cloud,
    "02n":cloud,
    "03d":cloud,
    "03n":cloud,
    "04d":drizzle,
    "04n":drizzle,    
    "09d":rain,
    "09n":rain,
    "10d":rain,
    "10n":rain,
    "13d":snow,
    "13n":snow
}
    const search =async(city)=>{
        if(city === ""){
            alert("Enter City Name")
            return;
        }
        try {
            // const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_APP_ID}&units=metric`;
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${"b2cc98b92d80d3e7ed9f0d53566d651a"}&units=metric`;            

          const response = await fetch(url);
          const data = await response.json();
          console.log(data)

        const icon = allIcon[data.weather[0].icon] || clear;
        setWeatherData({
            humidity:data.main.humidity,
            temperature:data.main.temp,
            windspeed:Math.floor(data.wind.speed),
            location:data.name,
            icon:icon
        })

        } catch (error) {
            setWeatherData(false);
            console.error("Error is Fetching Weather Data")
            alert("Invalid Location")
        }
    }


useEffect(()=>{
    // search("");
},[])


  return (
    <div className='weather'>
        <div className="search-bar">
            <input ref={inputRef} type="text" placeholder='Search'></input>
            <img src={searc} alt="" onClick={()=>search(inputRef.current.value)}></img>
        </div>
        {weatherData?<>
        
        <img src={weatherData.icon} alt="" className='clear-icon'></img>
        <p className='temp'>{weatherData.temperature} C</p>
        <p className='location'>{weatherData.location}</p>
        <div className="weather-data">
            <div className="col">
                <img src={humidity} alt=""></img>
                <p>{weatherData.humidity}%</p>
                <p>Humidity</p>
            </div>
            <div className="col">
                <img src={wind} alt=""></img>
                <p>{weatherData.windspeed} hm/hr</p>
                <p>Wind Speed</p>
            </div>
        </div>
        </>:<></>}
    </div>
  )
}

export default Weather