import React, { useContext } from 'react'
import Navbar from './Componentes/Navbar'
import ThemeButton from './Componentes/ThemeButton'
import ThemeContext from './Contex/ThemeContex'
import SearchForm from './Componentes/SearchForm'
import WetherCard from './Componentes/WetherCard'
import NewsCard from './Componentes/NewsCard'
import { WeatherProvider } from './Weather/WeatherContext'
import { NewsProvider } from './News/NewsContext'

const App = () => {

 const {theme} = useContext(ThemeContext)

  return (
    <WeatherProvider>
     <NewsProvider>
      <Navbar/>
     <div className={theme ?"p-8 min-h-screen " :"p-8 min-h-screen bg-gray-900"}>
      <marquee className="text-gray-500 my-2">Latest News</marquee>
     <SearchForm/> 
     <h1 className='my-4 text-center text-gray-600 font-bold text-2xl'>Latest News</h1>

     <div className={theme ? 'border border-gray-300 rounded-sm p-4 grid gird-cols-1 md:grid-cols-3 gap-3' :'border border-gray-700 rounded-sm p-4 grid gird-cols-1 md:grid-cols-3 gap-3'}>
      <WetherCard/>
       <NewsCard/>
     </div> 
     </div>
     <ThemeButton/>
     </NewsProvider>
    </WeatherProvider>
  )
}

export default App

