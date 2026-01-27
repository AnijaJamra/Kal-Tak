import React, { useContext, useEffect } from 'react'
import ThemeContext from '../Contex/ThemeContex'
import NewsContainer from './NewsContainer'
import NewsContext from '../News/NewsContext'
import { fetchNews } from '../News/NewsSearvice'


const NewsCard = () => {

 const {theme} = useContext(ThemeContext)
 const {allNews , dispatch} = useContext(NewsContext)
 
 //Fetching News
 const getNews = async(topic) => {
   const data = await fetchNews(topic)
   dispatch({
     type: "GET_NEWS",
     payload: data
   })
 }
 
 useEffect(() => {
   getNews("Indore")
 },[])
 
 
 
 
  if(!allNews || allNews.length === 0){
   return(
 <h1 className='text-center my-4 text-4xl text-gray-600'>Loading...</h1>
   )
  }


  return (
    <div className={theme ? 'border border-gray-300 p-4 rounded-sm text-gray-500 col-span-1  md:col-span-2  shadow-xl' : 'border border-gray-700 p-4 rounded-sm text-white col-span-1  md:col-span-2 '} >
       {
        allNews.map((news , index) => <NewsContainer key={index} news={news}/>)
       }

      </div>
  )
}

export default NewsCard




