import React from 'react'

const Recommend = () => {
const movies = [
  {
    id: 1,
    title: "Inception",
    poster:
      "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_UF894,1000_QL80_.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    poster:
      "https://resizing.flixster.com/47rDB5jGZrHWyRMRYMZKenbTcHU=/fit-in/705x460/v2/https://resizing.flixster.com/Y_sqtbGDcspx4oob3nD-lojSLjc=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2YyMWZjZTQ2LWQwZGItNGRhMi1hZjg3LWFhZDQ1YWU1OTQ2NC53ZWJw",
  },
  {
    id: 3,
    title: "The Dark Knight",
    poster:
      "https://i.redd.it/z19ndjd7m2ac1.jpeg",
  },
  {
    id: 4,
    title: "Avatar",
    poster:
      "https://m.media-amazon.com/images/I/41kTVLeW1CL._AC_.jpg",
  },
  {
    id: 5,
    title: "Spider-Man: Homecoming",
    poster:
      "https://play-lh.googleusercontent.com/4SDU8LISodRn1IJF81UH8Ql1WsIAvDKojQevt8bNgpnYcEdNeHXS-Kpx7ZWhm792exQ",
  },
  {
    id: 6,
    title: "Avengers: Endgame",
    poster:
      "https://m.media-amazon.com/images/I/81ai6zx6eXL._AC_UF894,1000_QL80_.jpg",
  },
  {
    id: 7,
    title: "Joker",
    poster:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSBLiJg7gIX0q1Gqzar1ciI3JQU9tgovEw5elkE4anxrC89j-tORrO92b-cxm7LciN8dg&usqp=CAU",
  },
  {
    id: 8,
    title: "Spider-Man: Far From Home",
    poster:
      "https://m.media-amazon.com/images/I/81Zyio4oO3L._AC_UF1000,1000_QL80_.jpg",
  },
];
  return (
    <div className="my-12 mx-8 text-white">
      <h1 className="text-3xl font-bold mb-8 text-white">Recommended Movies</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
      {
        movies.map((movie)=>(
            <div
    key={movie.id}
    className="border border-[#1f1e1e] rounded-lg pb-4 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 bg-[#121212]"
  >
    <img
      src={movie.poster}
      alt={movie.title}
      className="mb-4 rounded-t-lg h-64 w-full object-cover"
    />
    <h1 className="text-xl px-2 font-semibold mb-2 text-white">{movie.title}</h1>
  </div>
        ))
      }
      </div> 
    </div>
  )
}

export default Recommend
