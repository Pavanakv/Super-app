import { useStore } from "../store/useStore";
import profileImg from "../assets/profile.png";

const UserProfileWidget = () => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  return (
    <div className="w-full h-[250px] bg-[#5746EA] rounded-3xl p-5 flex gap-5 shadow-lg">

      {/* Profile Image */}
      <div className="w-[120px] h-full flex-shrink-0">
        <img
          src={user.profilePic || profileImg}
          alt="Profile"
          className="w-full h-full rounded-2xl object-cover border-[3px] border-[#FFCA28]"
        />
      </div>

      {/* Right Section */}
      <div className="flex flex-col flex-1 justify-between">

        {/* User Details */}
        <div>
          <p className="text-white text-[18px] font-normal">
            {user.name || "KK Vinay"}
          </p>

          <p className="text-white text-[16px] mt-1">
            {user.email || "vinay090@gmail.com"}
          </p>

          <h1 className="text-white text-[48px] font-bold leading-none mt-3">
            {user.username || "vinay060"}
          </h1>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <div
              key={category}
              className="bg-[#9F94FF] rounded-full h-9 flex items-center justify-center text-white text-sm font-medium"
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