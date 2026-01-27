import React, { useContext } from 'react'
import ThemeContext from '../Contex/ThemeContex'
import { Newspaper } from 'lucide-react';

const Navbar = () => {

const {theme} = useContext(ThemeContext)

  return (
   <nav className={theme ? 'bg-[#1A2A80] p-3 text-3xl font-bold text-white shadow-xl flex item-center gap-2' : 'bg-stone-900 p-3 text-3xl font-bold text-white shadow-xl  flex item-center gap-2'}>
   <Newspaper className="text-white font-bold"/> <h1>Kal-Tak</h1>
   </nav>
  )
}

export default Navbar



