import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useStore } from "../store/useStore";
import CategoryCard from "../components/CategoryCard.jsx";

const ALL_CATEGORIES = [
  "Action",
  "Drama",
  "Romance",
  "Thriller",
  "Western",
  "Horror",
  "Fantasy",
  "Music",
  "Fiction",
];

const MIN_SELECTION = 3;

const Categories = () => {
  const storedCategories = useStore((state) => state.categories);
  const setCategories = useStore((state) => state.setCategories);
  const navigate = useNavigate();

  const [selected, setSelected] = useState(storedCategories || []);
  const [showWarning, setShowWarning] = useState(false);

  const toggleCategory = (name) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const removeCategory = (name) => {
    setSelected((prev) => prev.filter((c) => c !== name));
  };

  const canContinue = selected.length >= MIN_SELECTION;

  const handleContinue = () => {
    if (!canContinue) {
      setShowWarning(true);
      return;
    }
    setCategories(selected);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-surface px-6 py-10">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <h2
            className="text-3xl mb-8 text-brand-400"
            style={{ fontFamily: "'Single Day', cursive" }}
          >
            Super app
          </h2>
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Choose your entertainment category
          </h1>

          <div className="flex flex-wrap gap-2 mb-3">
            {selected.map((c) => (
              <span
                key={c}
                className="flex items-center gap-2 rounded-full bg-brand-600 px-4 py-1.5 text-sm font-medium text-white"
              >
                {c}
                <button
                  type="button"
                  onClick={() => removeCategory(c)}
                  className="text-white/80 hover:text-white"
                  aria-label={`Remove ${c}`}
                >
                  ✕
                </button>
              </span>
            ))}
          </div>

          {showWarning && !canContinue && (
            <p className="mb-4 flex items-center gap-2 text-sm text-red-500">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2L1 21h22L12 2zm1 15h-2v2h2v-2zm0-8h-2v6h2V9z" />
              </svg>

              Minimum 3 category required
            </p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {ALL_CATEGORIES.map((name) => (
            <CategoryCard
              key={name}
              name={name}
              selected={selected.includes(name)}
              onToggle={() => toggleCategory(name)}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-end mt-8 mr-40">
        <button
          type="button"
          onClick={handleContinue}
          className="rounded-full bg-green-600 px-8 py-3 text-white font-semibold hover:bg-green-500 transition"
        >
          Next Page
        </button>
      </div>
    </div>
  );
};

export default Categories;