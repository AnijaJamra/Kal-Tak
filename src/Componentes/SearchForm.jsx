import React, { useContext, useState } from 'react'
import ThemeContext from '../Contex/ThemeContex'
import { Search } from 'lucide-react'
import NewsContext from '../News/NewsContext'
import { fetchNews } from '../News/NewsSearvice'
import TrendingList from './TrendingList'

const SearchForm = () => {

     const {theme} = useContext(ThemeContext)
     const {dispatch} = useContext(NewsContext)

     const [topic, setTopic] = useState("")
     
    const getNews = async(topic) => {
      const data = await fetchNews(topic)
      dispatch({
        type: "GET_NEWS",
        payload: data
      })
    }

     const handleGetNews = (e) => {
      e.preventDefault()
      getNews(topic)
      setTopic("")
     }

  return (
    <div className={theme ? "border border-gray-200 p-4 rounded-sm w-full shadow-xl " :"border border-gray-700 p-4 rounded-sm w-full "}>
        <h1 className='text-center my-2 text-gray-600 font-bold text-3xl flex items-center justify-center space-x-2'><Search className='mx-2' />Search Any News</h1>
        <p className='text-center mb-2 text-gray-400 text-sm '>Search Any News, Anywhere.24/7</p>
        <form onSubmit={ handleGetNews}>
          <input value={topic} onChange={(e) => setTopic(e.target.value)} className='border border-gray-300 bg-white p-2 rounded-sm outline-none w-full' type="text" placeholder='Enter Any Topic' />
          <button className='bg-gray-500 hover:bg-[#B4B4B3] p-2  w-full rounded-md text-white text-xl font-bold cursor-pointer mt-2'>Search News</button>
        </form>
       <TrendingList/>
      </div>
  )
}

export default SearchForm
