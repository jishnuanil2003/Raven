import React from 'react'
import logo from '../assets/logo.png'

const Navbar = () => {
    return (
        <div>
            <nav className='flex justify-between items-center'>
                <img src={logo} alt="logo" className='w-24 mx-8 my-2 cursor-pointer' />
                <li className='flex gap-8 font-semibold'>
                    <ul>Movies</ul>
                    <ul>Profile</ul>
                    <ul>Logout</ul>
                </li>
                <div className="flex mx-12 gap-4 items-center">
                <div className="rounded-full w-8 h-8 bg-white text-black font-bold text-lg flex justify-center items-center">J</div>
                <span className='text-lg font-bold'>Jishnu A</span>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
