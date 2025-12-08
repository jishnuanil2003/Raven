import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import { MoveRightIcon } from 'lucide-react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const movie_genre = [
  {
    id: 1,
    genre: "Action"
  },
  {
    id: 2,
    genre: "Comedy"
  },
  {
    id: 3,
    genre: "Horror"
  },
  {
    id: 4,
    genre: "Drama"
  },
  {
    id: 5,
    genre: "Sci-Fi"
  },
  {
    id: 6,
    genre: "Fantasy"
  },
  {
    id: 7,
    genre: "Romance"
  },
  {
    id: 8,
    genre: "Thriller"
  },
  {
    id: 9,
    genre: "Animation"
  },
  {
    id: 10,
    genre: "Adventure"
  },
  {
    id: 11,
    genre: "Documentary"
  },
]
const Favourite = () => {
  const navigate = useNavigate()
  const [movies, setMovies] = useState(null)
  const handleFavouriteSubmit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('acess_token');
      if (!token) {
        alert("You must log in first");
        return;
      }
      const req = await axios.post("http://127.0.0.1:8000/modules/api/movies/favourite/genere", { genre: movies }, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        }
      })
      console.log(req.data)
      navigate('/dashboard')
    } catch (error) {
      console.log(error)
    }

  }
  return (
    <div>
      <Navbar />
      <h1 className='text-xl font-semibold my-8 mx-12'>Select your favourite genre</h1>
      <div className="grid grid-cols-4 mx-12 gap-12">
        {movie_genre.map((movie) => (
          <div key={movie.id} className={`px-8 py-4 font-medium rounded-r-lg border-r-2  border-r-yellow-400 ${movies === movie.genre ? `bg-yellow-400 text-black` : `bg-gray-900`}`} onClick={() => { setMovies(movie.genre) }}>{movie.genre}</div>
        ))}
        <button className='bg-yellow-400 rounded-full w-18 h-18 text-black flex justify-center items-center hover:bg-yellow-500 cursor-pointer' onClick={handleFavouriteSubmit}><MoveRightIcon className='w-12 font-black h-8' /></button>
      </div>
    </div>
  )
}

export default Favourite
