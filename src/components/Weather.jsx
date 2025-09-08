import React from 'react'
import {useRef, useEffect, useState} from "react"
import './weather.css';
import searchIcon from '../assets/search.png';
import clearIcon from '../assets/clear.png';
import cloudIcon from '../assets/cloud.png';
import humidityIcon from '../assets/humidity.png';
import windIcon from '../assets/wind.png';
import drizzleIcon from '../assets/drizzle.png';
import rainIcon from '../assets/rain.png';
import snowIcon from '../assets/snow.png';


const Weather = () => {
      const inputRef = useRef();
      const [weatherData, setWeatherData] = useState(null);

      const search = async(city) =>{
       try{
         const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_API_ID}`;
         const response = await fetch(url);
         const data = await response.json();
         console.log(data);
         setWeatherData(data);
       
    }catch (error){
    }    
      }

useEffect(() =>{
    search("london");
},[]);

  return (
    <div className='weather'>
       <div className='search-bar'>
        <input type="text" placeholder='search'/>
        <img src={searchIcon} alt="" onClick={()=>search(inputRef.current.value)}/>
       </div>

       <img src={cloudIcon} alt=""  className='weather-icon'/>
       <p className='temperature'>100°c</p>
       <p className='location'>new york</p>

       <div className="weather-data">
        <div className="col">
          <img src={humidityIcon} alt="" />
          <div>
            <p>80%</p>
           <span>Humidity</span>
          </div>
        </div>
       

        <div className="col">
          <img src={windIcon} alt="" />
          <div>
            <p>80km</p>
           <span>Wind Speed</span>
          </div>
        </div>
       </div>

    </div>
  );
}

export default Weather;