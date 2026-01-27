import React, { useContext } from 'react'
import ThemeContext from '../Contex/ThemeContex'
import { Sun ,MoonStar } from 'lucide-react';

const ThemeButton = () => {

const {dispatch, theme} = useContext(ThemeContext)

const handleThemeSwitch = () => {
  dispatch({type: "SWITCH_THEME"})
    localStorage.setItem("theme", JSON.stringify(theme ? false : true))
}

  return (
    <button className={!theme ? 'bg-black p-3 rounded-full text-white  font-bold fixed bottom-10 left-7 shadow-xl' : 'bg-[#1A2A80] p-3 rounded-full text-white  font-bold fixed bottom-10 left-7 shadow-xl'}  onClick={() => handleThemeSwitch()}>
      
      {
        theme ?  <Sun /> :<MoonStar />
      }
    </button>
  )
}

export default ThemeButton
 