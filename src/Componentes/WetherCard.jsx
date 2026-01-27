import React, { useContext, useEffect, useState } from 'react'
import ThemeContext from '../Contex/ThemeContex'
import WeatherContext from '../Weather/WeatherContext'
import { fetchWeather } from '../Weather/WeatherSearvice'

const WetherCard = () => {

    const {theme} = useContext(ThemeContext)
    const { weatherData, dispatch } = useContext(WeatherContext)
    const [city , setCity] = useState("")

    const getWeather = async (city) => {
      const data = await fetchWeather(city)
       dispatch({
        type: "GET_WEATHER",
        payload: data
       })
      
    }

    const handleFormSubmit = (e) => {
      e.preventDefault()
      getWeather(city)
      setCity("")
    }


    useEffect (() => {
       getWeather("indore")  
    }, [])

    if(!weatherData){

      return(
           <div className={theme ? 'border border-gray-300 p-4 rounded-sm text-white shadow-xl':'border border-gray-700 p-4 rounded-sm text-white '} >
        <h3 className='text-gray-500 text-xl mb-4 font-seibold'> Weather Loading...</h3>
        
      </div>
      )
    }

  return (
     <div className={theme ? 'border border-gray-300 p-4 rounded-sm text-white shadow-xl':'border border-gray-700 p-4 rounded-sm text-white '} >
        <h3 className='text-gray-500 text-xl mb-4 font-seibold'>Today's Weather</h3>
        
        <div className='flex item-cemter justify-between'>
          <div>
          <h3 className='text-gray-500 text-4xl mb-4 font-bold'>{weatherData?.current.temp_c} C</h3>
           <h3 className='text-gray-500 text-xl mb-4 font-seibold'>{weatherData?.location.name}</h3>
        </div>
        <div >
          <img className='h-25'  src={weatherData?.current.condition.icon} alt="" />
          <p className={theme ? 'text-gray-700 text-lg font-bold text-center pb-5 pt-1' : 'text-gray-300 text-lg font-bold text-center pb-5 pt-1'}>{weatherData?.current.condition.text}</p>
        </div>
        </div>
        <form onSubmit={handleFormSubmit} className='my-2' >
          <input value={city} onChange={(e) => setCity(e.target.value)} type="text" className={theme ? 'p-3 border border-gray-300 w-full rounded-sm text-xl border border-gray-300 text-gray-900 focus:outline-none ' :'p-3 border border-gray-300 w-full rounded-sm text-xl border border-gray-600 focus:outline-none '} placeholder='Enter City Name' />
          <button className='bg-yellow-500 hover:bg-yellow-600 cursor-pointer my-2 p-2 rounded-sm w-full text-xl'>Search Weather</button>
        </form>

        </div>
  )
}

export default WetherCard
