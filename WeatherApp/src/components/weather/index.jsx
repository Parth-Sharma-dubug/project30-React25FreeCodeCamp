/* eslint-disable no-empty */
/* eslint-disable no-unused-vars */
import React from 'react'
import Search from '../search'
import { useState } from 'react'
import { useEffect } from 'react';

function Weather() {

    const [search,setSearch]=useState('')
    const [loading,setLoading]=useState(false);
    const [weatherData,setWeatherData]=useState(null);

    async function fetchWeatherData(param){
        setLoading(true)
        try{
            const response=await fetch(`https://api.openweathernap.org/data/2.5/weather?q=${param}&appid=e34b4c51d8c2b7bf48d5217feff79e`)

            const data=await response.json();
            if(data){
                setWeatherData(data);
                setLoading(false)
            }
        }catch(e){
            console.log(e)
            setLoading(false)
        }
    }

    function getCurrentDate(){
        return new Date().toLocaleDateString('en-us',{
            weekday:'long',
            month:'long',
            day:'numeric',
            year:'numeric'
        })
    }
    
    
    async function handleSearch(){
        fetchWeatherData(search)
    }

    useEffect(()=>{
        fetchWeatherData("bangalore")
    },[])

  return (
    <div>
    <Search
    search={search}
    setSearch={setSearch}
    handleSearch={handleSearch}
    />
    {
        loading ? (<div className='loading'>Loading.........</div>)
        : (<div>
            <div className='city-name'>
                <h2>
                    {weatherData?.name},<span>{weatherData?.sys?.country}</span>
                </h2>
            </div>
            <div className='date'>
                <span>{getCurrentDate()}</span>
            </div>
            <div className='temperature'>{weatherData?.main?.temp}</div>
            <p className='description'>
                {weatherData && weatherData.weather && weatherData.weather[0] ? weatherData.weather[0].description : ''}
            </p>
            <div className='weather-info'>
                <div className='column'>
                    <div>
                        <p className='wind'>{weatherData?.wind?.speed}</p>
                        <p>wind speed</p>
                    </div>
                </div>
                <div className="column">
                <div>
                        <p className='humidity'>{weatherData?.wind?.humidity}</p>
                        <p>humidity</p>
                    </div>
                </div>
            </div>
        </div>
    )}
    </div>
  )
}

export default Weather
