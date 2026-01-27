import React, { useContext, useEffect } from 'react'
import ThemeContext from '../Contex/ThemeContex'



const NewsContainer = ({news}) => {

const {theme} = useContext(ThemeContext)



  return (
   <div className={theme ? 'border border-gray-300 p-4 rounded-md flex flex-col md:flex-row space-y-6 md:space-y-0 gap-4'
    :'border border-gray-600 p-4 rounded-md flex flex-col md:flex-row space-y-6 md:space-y-0 gap-4'}>
        <img className='h-60 w-full md:w-60 rounded-md object-cover' src={news.urlToImage || "data:image/png;base64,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"} alt="" />
         <div className='flex justify-between flex-col relative '>
        <h1 className='text-xl text-gray-400 font-bold mb-2'>{news.title}</h1>
        <p className='text-sm text-gray-500'>{news.description}</p>
        <p  className='text-xs mt-4 text-gray-500' > {news.source.name}</p>
        <p  className='text-xs mt-4 text-gray-500' >Source : {news.source.name} </p>
        <p  className='text-xs mt-1 text-gray-500' >Date :{new Date(news.publishedAt).toLocaleDateString('en-IN')}</p>
        <a href={news.url} target='_blank' className={theme ? 'bg-[#C7DB9C] hover:bg-[#D3E671] text-gray-700 font-semibold  cursor-pointer rounded-sm p-3 w-50 absolute bottom-0 right-0' : 'bg-[#C7DB9C] hover:bg-[#66785F] text-gray-800 font-semibold  cursor-pointer rounded-sm p-3 w-50 absolute bottom-0 right-0 shadow-xl'}>Read Full News</a>
         </div>
        </div>
  )
}

export default NewsContainer
