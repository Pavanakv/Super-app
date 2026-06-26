import { useEffect, useState } from "react";
import { useStore } from "../store/useStore";
import { searchMoviesByGenre } from "../services/apiServices";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import profileImg from "../assets/profile.png";

const Movies = () => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  const [movies, setMovies] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const result = {};

        await Promise.all(
          categories.map(async (category) => {
            const response = await searchMoviesByGenre(category);
            result[category] = response || [];
          })
        );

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
    <div className="h-screen overflow-hidden bg-black text-white">
      <div className="max-w-7xl mx-auto px-10 py-8 h-full">

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1
              className="text-[34px] text-[#72DB73]"
              style={{ fontFamily: "'Single Day', cursive" }}
            >
              Super app
            </h1>

            <h2 className="mt-6 text-[32px] font-semibold">
              Entertainment according to your choice
            </h2>
          </div>

          <img
            src={user.profilePic || profileImg}
            alt="Profile"
            className="w-14 h-14 rounded-full object-cover border-2 border-[#5746EA] mt-6"
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-[70%]">
            <h2 className="text-2xl font-semibold">Loading Movies...</h2>
          </div>
        ) : (
          <div className="space-y-8 h-[calc(100%-110px)] overflow-y-auto scrollbar-hide pr-1">

            {categories.map((category) => (
              <div key={category}>
                <h3 className="text-xl font-medium mb-4 text-gray-200">
                  {category}
                </h3>

                <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-2">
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

        {selectedMovie && (
          <MovieModal
            imdbID={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        )}
      </div>
    </div>
  );
};

export default Movies;