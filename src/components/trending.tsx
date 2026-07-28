import { useEffect, useState } from "react";
import { getTrendingMovies } from "../services/movieApi";

function Trending() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const data = await getTrendingMovies();
        setMovies(data.results);
      } catch (error) {
        console.error(error);
      }
    }

    fetchMovies();
  }, []);

  return (
    <section className="bg-[#050816] px-8 py-10">
      <h2 className="text-4xl font-bold text-white mb-8">🔥 Trending Movies</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {movies.map((movie: any) => (
          <div
            key={movie.id}
            className="rounded-xl overflow-hidden bg-[#111827] hover:scale-105 transition duration-300"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-87.5 object-cover"
            />

            <div className="p-4">
              <h3 className="text-white font-semibold line-clamp-1">
                {movie.title}
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                ⭐ {movie.vote_average.toFixed(1)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Trending;
