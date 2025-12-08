import React from 'react'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'
import { Bell, Search } from 'lucide-react'

const Navbar = () => {
    const navigate = useNavigate()
    const handleLogout = ()=>{
        navigate('/login')
        localStorage.removeItem('acess_token')
        localStorage.removeItem('refresh_token')
    }
    return (
       <div className="flex justify-between items-center px-6 py-4 from-[#0c0820] to-transparent">
      <div className="flex items-center gap-4">
        <img src={logo} alt="logo"  className='w-16'/>
      </div>
      <div className="flex gap-4 items-center">
        <div className="relative w-96">
        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search for films, directors, or actors..."
          className="w-full bg-[#1c1b2e] text-white py-2 pl-10 pr-4 rounded-xl outline-none"
        />
      </div>
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-10 h-10 rounded-full border border-purple-500"
          onClick={handleLogout}
        />
      </div>
    </div>
    )
}

export default Navbar
