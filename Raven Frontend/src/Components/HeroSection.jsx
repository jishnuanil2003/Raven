import React, { useState } from 'react'
import banner from '../assets/intergalactic-journey-with-cast-lovable-cartoon-astronomers.jpg'

const HeroSection = () => {
  return (
    <div className="relative w-full h-[380px] flex justify-center items-center overflow-hidden mt-4">
      <img
        src={banner}
        className="w-full h-full object-cover opacity-90 rounded-2xl"
        alt="hero"
      />

      <div className="absolute inset-0 bg-gradient-r from-black/70 via-black/40 to-transparent flex flex-col justify-center p-10">
        <span className="text-sm text-orange-400 font-semibold bg-black/30 px-3 py-1 rounded-full mb-2 w-fit">
          🔥 Now Trending
        </span>

        <div className="flex gap-2 mb-3">
          <span className="text-xs bg-white/20 px-3 py-1 rounded-full text-white">
            Drama
          </span>
          <span className="text-xs bg-white/20 px-3 py-1 rounded-full text-white">
            Fantasy
          </span>
        </div>

        <h1 className="text-4xl font-bold text-white mb-3">
          Dimensional Kids on an Adventure
        </h1>

        <p className="text-gray-300 w-[45%] text-sm">
          When two curious kids stumble into a hidden portal, they travel across
          magical dimensions while trying to find their way home...
        </p>

        <div className="flex gap-4 mt-4">
          <button className="px-5 py-2 bg-purple-600 rounded-xl text-white font-semibold">
            ▶ Watch Now
          </button>
          <button className="px-4 py-2 bg-white/20 rounded-xl text-white">
            ...
          </button>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
