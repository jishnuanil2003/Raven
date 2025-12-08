export default function MovieRow({ title, movies }) {
  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-4 px-2">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <button className="text-gray-400 text-sm hover:text-white">
          See All
        </button>
      </div>

      <div className="flex gap-12 overflow-x-scroll no-scrollbar">
        {movies.map((movie, index) => (
          <div
            key={index}
            className="w-xl h-[140px] rounded-xl overflow-hidden relative cursor-pointer bg-gray-800"
          >
            <img src={movie.image} className="w-full h-full object-cover" />

            <div className="absolute inset-0 bg-black/50 p-3 flex flex-col justify-end">
              <span className="text-white font-medium">{movie.title}</span>
              <span className="text-xs text-gray-300">
                {movie.time} | {movie.episode}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}