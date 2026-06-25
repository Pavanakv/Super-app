const CATEGORY_DATA = {
  Action: {
    bg: "from-orange-600 to-orange-500",
    ring: "ring-lime-400",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",
  },
  Drama: {
    bg: "from-violet-600 to-purple-500",
    ring: "ring-violet-400",
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400",
  },
  Romance: {
    bg: "from-emerald-600 to-green-500",
    ring: "ring-pink-400",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400",
  },
  Thriller: {
    bg: "from-sky-500 to-sky-400",
    ring: "ring-amber-400",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400",
  },
  Western: {
    bg: "from-red-800 to-rose-700",
    ring: "ring-red-700",
    image:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400",
  },
  Horror: {
    bg: "from-indigo-700 to-violet-600",
    ring: "ring-indigo-500",
    image:
      "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=400",
  },
  Fantasy: {
    bg: "from-pink-600 to-fuchsia-500",
    ring: "ring-pink-400",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",
  },
  Music: {
    bg: "from-red-600 to-rose-500",
    ring: "ring-red-500",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
  },
  Fiction: {
    bg: "from-green-500 to-emerald-400",
    ring: "ring-green-400",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400",
  },
};

const CategoryCard = ({ name, selected, onToggle }) => {
  const item = CATEGORY_DATA[name];

  return (
    <button
      onClick={onToggle}
      className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${
        item.bg
      } p-3 text-left shadow-lg transition duration-200 hover:scale-105 ring-2 ${
        selected
          ? `${item.ring} ring-offset-2 ring-offset-black`
          : "ring-transparent"
      }`}
    >
      <h3 className="text-lg font-semibold text-white">{name}</h3>

      <img
        src={item.image}
        alt={name}
        className="mt-3 h-20 w-full rounded-lg object-cover"
      />

      {selected && (
        <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-green-600 font-bold">
          ✓
        </div>
      )}
    </button>
  );
};

export default CategoryCard;