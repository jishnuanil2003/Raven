import React, { useState } from 'react'

const SearchResult = () => {
    const[click,setClick] = useState(false)
  return (
    <div className='my-12 mx-8'>
      <h1 className='text-2xl font-bold mb-8'>Searched Result</h1>
      <div className="flex">
      <div className="border border-[#1f1e1e] w-1/5 rounded-lg pb-4 bg-[#121212]" onClick={()=>setClick(!click)}>
        <img src="https://preview.redd.it/9fm8811bz8x71.jpg?width=640&crop=smart&auto=webp&s=b5281d2aff1e06832470f4aa8f6301e81454f3a6" alt="" className='mb-4'/>
        <h1 className='text-xl px-2 font-semibold mb-4'>Spiderman: No Way Home</h1>
      </div>
      <div className={`w-full ml-8 transition-all duration-300 ease-in-out ${click ? 'visible max-h-screen' : 'hidden overflow-hidden'}`}>
        <h1 className='text-4xl font-bold'>Spiderman: No Way Home</h1>
        <div className="flex gap-3 mt-4">
        <div className=" border boder-white rounded-md px-4 py-2">Release: 2021</div>
        <div className=" border boder-white rounded-md px-4 py-2">Language: English</div>
        <div className=" border boder-white rounded-md px-4 py-2">Duration: 02:28 hr</div>
        </div>
        <p className='mt-4 text-justify text-gray-400'>Spider-Man: No Way Home is a 2021 American superhero film based on the Marvel Comics character Spider-Man, co-produced by Columbia Pictures and Marvel Studios, and distributed by Sony Pictures Releasing. It is the sequel to Spider-Man: Homecoming (2017) and Spider-Man: Far From Home (2019), and the 27th film in the Marvel Cinematic Universe (MCU). The film was directed by Jon Watts and written by Chris McKenna and Erik Sommers. It stars Tom Holland as Peter Parker / Spider-Man alongside Zendaya, Benedict Cumberbatch, Jacob Batalon, Jon Favreau, Jamie Foxx, Willem Dafoe, Alfred Molina, Benedict Wong, Tony Revolori, Marisa Tomei, Andrew Garfield, and Tobey Maguire. In the film, Parker asks Dr. Stephen Strange (Cumberbatch) to use magic to make his identity as Spider-Man a secret again after it was revealed to the world at the end of Far From Home. When the spell goes wrong because of Parker's actions, the multiverse is broken open and several visitors from alternate realities are brought into Parker's universe.</p>
        <h1 className='text-xl font-bold mt-4'>Cast</h1>
        <div className="flex gap-3 mt-4">
        <div className=" border boder-white rounded-md px-4 py-2">Tom Holland</div>
        <div className=" border boder-white rounded-md px-4 py-2">Andrew Garfield</div>
        <div className=" border boder-white rounded-md px-4 py-2">Toby Maguire</div>
        <div className=" border boder-white rounded-md px-4 py-2">Toby Maguire</div>
        <div className=" border boder-white rounded-md px-4 py-2">Benedict Cumberbatch</div>
        <div className=" border boder-white rounded-md px-4 py-2">Zendaya</div>
        <div className=" border boder-white rounded-md px-4 py-2">William Duffow</div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default SearchResult
