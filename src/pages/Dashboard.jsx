import { useNavigate } from "react-router-dom";
import UserProfileWidget from "../components/UserProfileWidget";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black px-4 py-8">
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 gap-6 lg:grid-cols-[1.12fr_1.12fr_1fr] lg:grid-rows-[520px_250px]">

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
        <div className="lg:col-span-2">
          <TimerWidget />
        </div>

        {/* BUTTON */}
        <div className="flex items-end justify-end">
          <button
            onClick={() => navigate("/movies")}
            className="h-12 w-36 rounded-full bg-[#148A08] text-white font-semibold hover:bg-[#1aa30a] transition"
          >
            Browse
          </button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;