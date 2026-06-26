import { useEffect, useMemo, useRef, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");
const MAX_HOURS = 23;
const MAX_MIN_SEC = 59;

const TimerWidget = () => {
  const [inputs, setInputs] = useState({ h: 5, m: 9, s: 0 });
  const totalAtStart = useRef(0);
  const [remaining, setRemaining] = useState(5 * 3600 + 9 * 60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);

  const totalSeconds = (vals = inputs) =>
    Number(vals.h || 0) * 3600 + Number(vals.m || 0) * 60 + Number(vals.s || 0);

  useEffect(() => {
    if (!running) return undefined;
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const handleStartPause = () => {
    if (running) {
      setRunning(false);
      return;
    }
    if (remaining === 0) {
      const total = totalSeconds();
      setRemaining(total);
      totalAtStart.current = total || 1;
    } else if (totalAtStart.current === 0) {
      totalAtStart.current = remaining;
    }
    setFinished(false);
    setRunning(true);
  };

  const handleReset = () => {
    setRunning(false);
    setFinished(false);
    const total = totalSeconds();
    setRemaining(total);
    totalAtStart.current = total;
  };

  const step = (field, delta) => () => {
    if (running) return;
    const max = field === "h" ? MAX_HOURS : MAX_MIN_SEC;
    setInputs((prev) => {
      const next = {
        ...prev,
        [field]: Math.max(0, Math.min(max, prev[field] + delta)),
      };
      const total = totalSeconds(next);
      setRemaining(total);
      totalAtStart.current = total;
      return next;
    });
  };

  const h = Math.floor(remaining / 3600);
  const m = Math.floor((remaining % 3600) / 60);
  const s = remaining % 60;

  const progress = useMemo(() => {
    if (!totalAtStart.current) return 1;
    return remaining / totalAtStart.current;
  }, [remaining]);

  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="rounded-3xl bg-[#101744] p-6 shadow-xl flex flex-col sm:flex-row items-center gap-8">
      {/* Circular dial */}
      <div className="relative w-44 h-44 flex-shrink-0">
        <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
          <circle cx="100" cy="100" r={radius} stroke="#26305f" strokeWidth="14" fill="none" />
          <circle
            cx="100"
            cy="100"
            r={radius}
            stroke="#FF6B5B"
            strokeWidth="14"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-white tabular-nums">
            {pad(h)}:{pad(m)}:{pad(s)}
          </span>
        </div>
      </div>

      {/* Steppers + controls */}
      <div className="flex-1 w-full">
        <div className="grid grid-cols-3 gap-6 mb-6 text-center">
          {[
            { key: "h", label: "Hours" },
            { key: "m", label: "Minutes" },
            { key: "s", label: "Seconds" },
          ].map(({ key, label }) => (
            <div key={key}>
              <p className="text-sm text-white/60 mb-1">{label}</p>
              <button
                type="button"
                onClick={step(key, 1)}
                disabled={running}
                className="text-white/50 hover:text-white disabled:opacity-30 text-lg leading-none"
              >
                ▲
              </button>
              <p className="text-3xl font-bold text-white tabular-nums my-1">
                {pad(inputs[key])}
              </p>
              <button
                type="button"
                onClick={step(key, -1)}
                disabled={running}
                className="text-white/50 hover:text-white disabled:opacity-30 text-lg leading-none"
              >
                ▼
              </button>
            </div>
          ))}
        </div>

        {finished && (
          <p className="text-center text-sm font-medium text-red-400 mb-3">
            ⏰ Time's up!
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleStartPause}
            className="flex-1 rounded-full bg-[#FF6B5B] py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#ff8274] transition"
          >
            {running ? "Pause" : "Start"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-white/20 px-5 text-sm font-semibold text-white/70 hover:bg-white/5 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimerWidget;