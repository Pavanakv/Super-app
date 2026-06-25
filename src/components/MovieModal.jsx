import { useEffect, useState } from "react";
import { fetchMovieDetails } from "../services/apiServices";

const MovieModal = ({ imdbID, onClose }) => {
  const [movie, setMovie] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    fetchMovieDetails(imdbID)
      .then((data) => {
        if (!cancelled) {
          setMovie(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [imdbID]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-ink">Movie Details</h2>
          <button
            onClick={onClose}
            className="rounded-full px-3 py-1 text-sm text-ink/50 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {status === "loading" && <p className="text-sm text-ink/50">Loading details…</p>}
        {status === "error" && (
          <p className="text-sm text-red-500">Couldn't load movie details.</p>
        )}

        {status === "ready" && movie && (
          <div className="flex flex-col gap-5 sm:flex-row">
            {movie.Poster && movie.Poster !== "N/A" && (
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="h-64 w-44 flex-shrink-0 rounded-xl object-cover self-center sm:self-start"
              />
            )}
            <div>
              <h3 className="text-lg font-bold text-ink">
                {movie.Title} <span className="text-ink/50">({movie.Year})</span>
              </h3>
              <div className="mt-1 flex flex-wrap gap-2 text-xs text-ink/60">
                <span>⭐ {movie.imdbRating}</span>
                <span>•</span>
                <span>{movie.Runtime}</span>
                <span>•</span>
                <span>{movie.Genre}</span>
              </div>
              <p className="mt-3 text-sm text-ink/70">{movie.Plot}</p>
              <p className="mt-3 text-xs text-ink/50">
                <span className="font-semibold text-ink/70">Cast: </span>
                {movie.Actors}
              </p>
              <p className="mt-1 text-xs text-ink/50">
                <span className="font-semibold text-ink/70">Director: </span>
                {movie.Director}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
