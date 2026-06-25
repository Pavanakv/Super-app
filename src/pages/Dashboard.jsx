import { useNavigate } from "react-router-dom";
import UserProfileWidget from "../components/UserProfileWidget";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black flex justify-center py-8">
      <div className="w-[1320px] grid grid-cols-[470px_470px_420px] grid-rows-[520px_250px] gap-6">

        {/* LEFT */}
        <div className="flex flex-col gap-5">
          <UserProfileWidget />
          <WeatherWidget />
        </div>

        {/* NOTES */}
        <NotesWidget />

        {/* NEWS */}
        <NewsWidget />

        {/* TIMER */}
        <div className="col-span-2">
          <TimerWidget />
        </div>

        {/* BUTTON */}
        <div className="flex items-end justify-end">
          <button
            onClick={() => navigate("/movies")}
            className="h-12 w-36 rounded-full bg-[#148A08] text-white font-semibold"
          >
            Browse
          </button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;