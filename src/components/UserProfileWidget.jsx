import { useStore } from "../store/useStore";

const UserProfileWidget = () => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  return (
    <div className="w-full h-[250px] bg-[#5746EA] rounded-3xl p-5 flex gap-5 shadow-lg">

      {/* Profile Image */}
      <div className="w-[120px] h-full flex-shrink-0">
        <img
          src={user.profilePic || "https://i.pravatar.cc/300"}
          alt="Profile"
          className="w-full h-full object-cover rounded-xl border-2 border-yellow-400"
        />
      </div>

      {/* Right Content */}
      <div className="flex flex-col flex-1">

        {/* User Details */}
        <div>
          <p className="text-white text-lg">
            {user.name || "KK Vinay"}
          </p>

          <p className="text-white/90 text-base">
            {user.email || "vinay090@gmail.com"}
          </p>

          <h1 className="text-white text-5xl font-bold leading-none mt-2">
            {user.username || "vinay060"}
          </h1>
        </div>

        {/* Category Chips */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          {categories.map((category) => (
            <div
              key={category}
              className="bg-[#9F94FF] rounded-full py-2 text-center text-white text-sm font-medium"
            >
              {category}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default UserProfileWidget;