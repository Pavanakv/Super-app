import { useEffect, useRef, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");

const TimerWidget = () => {
  const [hours, setHours] = useState(5);
  const [minutes, setMinutes] = useState(9);
  const [seconds, setSeconds] = useState(0);

  const [remaining, setRemaining] = useState(5 * 3600 + 9 * 60);
  const [running, setRunning] = useState(false);

  const interval = useRef(null);

  useEffect(() => {
    if (!running) return;

    interval.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval.current);
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval.current);
  }, [running]);

  useEffect(() => {
    if (!running) {
      setRemaining(hours * 3600 + minutes * 60 + seconds);
    }
  }, [hours, minutes, seconds, running]);

  const h = Math.floor(remaining / 3600);
  const m = Math.floor((remaining % 3600) / 60);
  const s = remaining % 60;

  const update = (setter, diff) => {
    setter((v) => Math.max(0, Math.min(99, v + diff)));
  };

  return (
    <div className="w-full h-[280px] rounded-3xl bg-[#1F2251] px-10 py-7 self-start">

      <div className="flex h-full">

        {/* LEFT */}

        <div className="w-[260px] flex items-center justify-center">

          <div className="relative w-[170px] h-[170px]">

            <div className="absolute inset-0 rounded-full border-[8px] border-[#FF6B6B]" />

            <div className="absolute inset-[14px] rounded-full bg-[#191C46] shadow-inner flex items-center justify-center">

              <h1 className="text-[26px] font-bold tracking-wide text-white">
                {pad(h)}:{pad(m)}:{pad(s)}
              </h1>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex-1 flex flex-col justify-center">

          <div className="flex justify-evenly">

            {[
              {
                label: "Hours",
                value: hours,
                set: setHours,
              },
              {
                label: "Minutes",
                value: minutes,
                set: setMinutes,
              },
              {
                label: "Seconds",
                value: seconds,
                set: setSeconds,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center"
              >
                <p className="text-[#B8B8B8] text-xl mb-4">
                  {item.label}
                </p>

                <button
                  disabled={running}
                  onClick={() => update(item.set, 1)}
                  className="text-2xl text-[#A6A6A6] hover:text-white"
                >
                  ▲
                </button>

                <div className="text-white text-[56px] leading-none font-light my-2">
                  {pad(item.value)}
                </div>

                <button
                  disabled={running}
                  onClick={() => update(item.set, -1)}
                  className="text-2xl text-[#A6A6A6] hover:text-white"
                >
                  ▼
                </button>

              </div>
            ))}

          </div>

          <div className="mt-8 flex justify-center">

            {!running ? (
              <button
                onClick={() => setRunning(true)}
                className="w-[420px] h-12 rounded-full bg-[#FF6B6B] text-white text-2xl hover:bg-[#ff5858]"
              >
                Start
              </button>
            ) : (
              <button
                onClick={() => setRunning(false)}
                className="w-[420px] h-12 rounded-full bg-yellow-500 text-black text-2xl"
              >
                Pause
              </button>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default TimerWidget;