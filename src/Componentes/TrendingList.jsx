import React, { useContext, useState } from 'react'
import NewsContext from '../News/NewsContext'
import { fetchNews } from '../News/NewsSearvice'

const TrendingList = () => {

   
    const {dispatch} = useContext(NewsContext)

    const [topic, setTopic] = useState("")
     
    const getNews = async(topic) => {
      const data = await fetchNews(topic)
      dispatch({
        type: "GET_NEWS",
        payload: data
      })
    }

  return (
     <ul className='my-2 flex items-center justify-center flex-wrap'>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white cursor-pointer text-center p-2 px-1' onClick={() => getNews("Indore")} >Indore</li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white  cursor-pointer text-center p-2 px-1' onClick={() => getNews("India")} >Trending</li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white  cursor-pointer text-center p-2 px-1' onClick={() => getNews("Bollywood")}>Entertainment</li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white  cursor-pointer text-center p-2 px-1' onClick={() => getNews("Indian Politics")}>Politics</li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white cursor-pointer text-center p-2 px-1' onClick={() => getNews("Indian Education")}>Education</li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white cursor-pointer text-center p-2 px-1' onClick={() => getNews("Indian Business")}>Business</li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white cursor-pointer text-center p-2 px-1' onClick={() => getNews("Internationl")}>Tnternationl</li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white cursor-pointer text-center p-2 px-1' onClick={() => getNews("Indian Sports")}>Sports </li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white cursor-pointer text-center p-2 px-1' onClick={() => getNews("Indian Techonology")}>Technology</li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white cursor-pointer text-center p-2 px-1' onClick={() => getNews("Indian funny")}>Meme</li>
      <li className='m-1 bg-blue-800 hover:bg-blue -900 rounded-sm text-white cursor-pointer text-center p-2 px-1' onClick={() => getNews("Artificial Intelligence")}>Artificial Intelligence </li>
      <li className='m-1 bg-blue-800 hover:bg-blue-900 rounded-sm text-white cursor-pointer text-center p-2 px-1' onClick={() => getNews("Indore")}>Sports News</li>

    </ul>
  )
}

export default TrendingList
