const PLACEHOLDER =
  "https://via.placeholder.com/400x600?text=No+Poster";

const MovieCard = ({ movie, onSelect }) => {

  const poster =
    movie.Poster !== "N/A"
      ? movie.Poster
      : PLACEHOLDER;

  return (

    <button
      onClick={() => onSelect(movie.imdbID)}
      className="flex-shrink-0 hover:scale-105 transition duration-300"
    >

      <img
        src={poster}
        alt={movie.Title}
        className="w-[280px] h-[170px] rounded-xl object-cover shadow-xl"
      />

    </button>

  );
};

export default MovieCard;