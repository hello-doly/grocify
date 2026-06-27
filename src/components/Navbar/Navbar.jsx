import React, { useEffect, useState } from 'react'
import { useRef } from 'react';
import { FaHeart, FaSearch, FaShoppingBag } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggolMenu = () => {
    setShowMenu(!showMenu);
  }

  useEffect(() => {
    const handlescroll = () => {
      setIsScrolled(window.scrollY > 10);
    }
    window.addEventListener('scroll', handlescroll);
    return () => window.removeEventListener('scroll', handlescroll);
  }, [])

  //focus search box

  let handleRef = useRef();

  let handleFocus = () => {
    handleRef.current.focus();
  }

  return (
    <header className={`bg-white fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,.1)]' : ''}`}>
      <nav className='max-w-350 mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center'>
        {/* Logo */}
        <Link to="/" className='text-3xl font-semibold'>
          Gr<span className='text-orange-500 '>O</span>cify
        </Link>

        {/* Desktop menu =====================*/}

        <ul className='md:flex items-center gap-x-15 hidden'>
          <li><a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a></li>
          <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition-all duration-300'>About us</a></li>
          <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition-all duration-300'>Process</a></li>
          <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition-all duration-300'>Contact us</a></li>
        </ul>

        {/* Nave Action ============================*/}
        <div className='flex items-center gap-x-5'>

          {/* Input field ============================*/}
          <div className='md:flex p-1 border-2 border-orange-500 rounded-full hidden items-center'>
            <input ref={handleRef} type="text" name="text" id="text" placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] px-3 focus:outline-none  ' />
            <button onClick={handleFocus} className='bg-linear-to-b from-red-600 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl hover:scale-105 transition-all duration-300'><FaSearch /></button>
          </div>

          <a href="#" className='text-zinc-800 text-2xl hover:scale-105 transition-all duration-300'><FaHeart /></a>
          <a href="#" className='text-zinc-800 text-2xl hover:scale-105 transition-all duration-300'><FaShoppingBag /></a>

          {/* Hanmburger =========================*/}
          <a href="#" className='text-zinc-800 text-3xl md:hidden' onClick={toggolMenu}>{!showMenu ? <GiHamburgerMenu /> : <RxCross2 />}</a>
        </div>

        {/* Mobile Menu */}

        <ul className={`flex flex-col w-75 gap-y-10 rounded-[5px] bg-orange-500/15 backdrop-blur-xl shadow-xl p-10 top-18 right-5 items-center gap-x-15 md:hidden absolute -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? 'left-1/2' : ""}`}>
          <li><a href="#home" className='font-semibold tracking-wider text-orange-500'>Home</a></li>

          <li><a href="#about" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition-all duration-300'>About us</a></li>

          <li><a href="#process" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition-all duration-300'>Process</a></li>

          <li><a href="#contact" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transition-all duration-300'>Contact us</a></li>

          <li className='flex p-1 border-2 border-orange-500 rounded-full md:hidden'>
            <input type="text" name="text" id="text" placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] px-3 focus:outline-none  ' />
            <button className='bg-linear-to-b from-red-600 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl hover:scale-105 transition-all duration-300'><FaSearch /></button>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
