import { Search } from "lucide-react";
import herobg from "../assets/herobg.jpg";

function Hero() {
  return (
    <section
      className="relative h-[45vh] md:h-[55vh] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${herobg})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-[#06071b]/40 to-[#050816]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 -mt-20">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
          <span className="text-white">Discover Your</span>

          <br />

          <span className="bg-linear-to-b from-blue-700 to-white bg-clip-text text-transparent">
            Next Movie
          </span>
        </h1>

        <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          Search millions of movies, explore trending films, watch official
          trailers and discover your next favorite movie.
        </p>
        <div className="max-w-2xl mx-auto flex items-center rounded-full overflow-hidden bg-black/30 backdrop-blur-md border border-cyan-400/20 shadow-xl">
          <input
            type="text"
            placeholder="Search movies..."
            className="flex-1 bg-transparent px-7 py-5 text-lg text-white placeholder:text-gray-400 outline-none"
          />

          <button className="bg-cyan-400 hover:bg-cyan-300 transition-all duration-300 px-8 py-5">
            <Search size={24} className="text-black" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
