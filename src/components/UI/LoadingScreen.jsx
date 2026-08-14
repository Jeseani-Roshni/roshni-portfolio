import React, { useEffect, useState } from "react";

export const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);

    return () => clearInterval(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#0b0c10] flex flex-col items-center justify-center transition-opacity duration-700 ${
        progress === 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="text-center">
        <span className="text-4xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#45f3ff] via-[#00ff87] to-[#ff45ec] font-serif">
          ROSHNI
        </span>
        <p className="mt-2 text-xs uppercase tracking-widest text-slate-400">
          Graphic Designer & Creative Developer
        </p>

        {/* Counter */}
        <div className="mt-8 text-5xl font-extrabold text-white font-mono">
          {progress}%
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-1.5 bg-slate-800 rounded-full mt-6 overflow-hidden mx-auto">
          <div
            className="h-full bg-gradient-to-r from-[#45f3ff] to-[#ff45ec] transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
