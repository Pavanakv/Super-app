import { useEffect, useState } from "react";
import {
  fetchCurrentWeather,
  fetchWeatherByCoords,
} from "../services/apiServices";

const FALLBACK_CITY = "Bengaluru";

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const loadWeather = async () => {
      try {
        let data;

        if (navigator.geolocation) {
          data = await new Promise((resolve) => {
            navigator.geolocation.getCurrentPosition(
              async (pos) => {
                try {
                  resolve(
                    await fetchWeatherByCoords(
                      pos.coords.latitude,
                      pos.coords.longitude
                    )
                  );
                } catch {
                  resolve(await fetchCurrentWeather(FALLBACK_CITY));
                }
              },
              async () => resolve(await fetchCurrentWeather(FALLBACK_CITY))
            );
          });
        } else {
          data = await fetchCurrentWeather(FALLBACK_CITY);
        }

        setWeather(data);
      } catch (err) {
        console.log(err);
      }
    };

    loadWeather();
  }, []);

  if (!weather) {
    return (
      <div className="w-full h-[170px] rounded-2xl bg-[#101744] flex items-center justify-center text-white">
        Loading Weather...
      </div>
    );
  }

  const now = new Date();

  const date = now.toLocaleDateString("en-GB").replace(/\//g, "-");

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="w-full overflow-hidden rounded-2xl shadow-lg">

      {/* Header */}

      <div className="bg-[#FF4ADE] h-12 flex items-center justify-between px-8">

        <span className="text-white font-bold text-2xl">
          {date}
        </span>

        <span className="text-white font-bold text-2xl">
          {time}
        </span>

      </div>

      {/* Body */}

      <div className="bg-[#101744] h-[130px] flex items-center justify-around text-white">

        {/* Weather */}

        <div className="flex flex-col items-center">

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            className="w-14"
            alt=""
          />

          <p className="text-xs capitalize">
            {weather.weather[0].description}
          </p>

        </div>

        {/* Temperature */}

        <div className="border-x border-white/20 px-8 text-center">

          <h1 className="text-5xl font-semibold">
            {Math.round(weather.main.temp)}°
          </h1>

          <div className="flex items-center justify-center gap-1 mt-2 text-xs">
            <span>🌡</span>
            <span>{weather.main.pressure} mbar</span>
          </div>

          <p className="text-[11px] text-white/70">
            Pressure
          </p>

        </div>

        {/* Wind & Humidity */}

        <div className="text-center space-y-2">

          <div>
            <h3 className="font-semibold">
              {weather.wind.speed} km/h
            </h3>

            <p className="text-[11px] text-white/70">
              Wind
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              {weather.main.humidity}%
            </h3>

            <p className="text-[11px] text-white/70">
              Humidity
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default WeatherWidget;