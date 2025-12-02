import React, { useState } from 'react'
import { SearchIcon } from 'lucide-react'

const Searchbar = () => {
    const[input,setInput] = useState('')
  return (
    <div className='my-12 mx-8'>
      <h1 className='text-2xl font-bold mb-8'>Search Movies</h1>
      <div className="flex gap-2 w-full">
      <input type="text" className='py-3 bg-[#ffffff00] w-full rounded-lg border border-gray-700 no-focus px-8' placeholder='Search movies here' onChange={(e)=>setInput(e.target.value)}/>
      <button className='bg-white text-black w-12 h-12 rounded-full text-md font-bold flex items-center justify-center hover:bg-yellow-300'><SearchIcon/></button>  
      </div>
    </div>
  )
}

export default Searchbar
