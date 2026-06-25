import { useEffect, useState } from "react";
import { useStore } from "../store/useStore";
import { searchMoviesByGenre } from "../services/apiServices";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";

const Movies = () => {
  const categories = useStore((state) => state.categories);

  const [movies, setMovies] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const result = {};

        for (const category of categories) {
          const response = await searchMoviesByGenre(category);
          result[category] = response || [];
        }

        setMovies(result);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [categories]);

  return (
    <div className="min-h-screen bg-black text-white">

      <div className="max-w-7xl mx-auto px-10 py-8">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div>

            <h1
              className="text-4xl text-[#72DB73]"
              style={{ fontFamily: "'Single Day', cursive" }}
            >
              Super App
            </h1>

            <h2 className="mt-8 text-3xl font-semibold">
              Entertainment according to your choice
            </h2>

          </div>

          <img
            src="https://i.pravatar.cc/150"
            alt=""
            className="h-16 w-16 rounded-full border-2 border-[#72DB73]"
          />

        </div>

        {loading ? (

          <div className="flex justify-center items-center h-[60vh]">

            <h2 className="text-2xl">Loading Movies...</h2>

          </div>

        ) : (

          <div className="mt-10 space-y-10">

            {categories.map((category) => (

              <div key={category}>

                <h3 className="text-2xl font-semibold text-gray-300 mb-5">

                  {category}

                </h3>

                <div className="flex gap-7 overflow-x-auto scrollbar-hide pb-3">

                  {movies[category]?.map((movie) => (

                    <MovieCard
                      key={movie.imdbID}
                      movie={movie}
                      onSelect={setSelectedMovie}
                    />

                  ))}

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      {selectedMovie && (

        <MovieModal
          imdbID={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />

      )}

    </div>
  );
};

export default Movies;