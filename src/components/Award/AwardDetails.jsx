import React from "react";
import { Award, Trophy, Star } from "lucide-react";

export const AwardDetails = () => {
  return (
    <div className="space-y-6 text-left gsap-reveal p-8 rounded-3xl bg-[#1e212d] border-2 border-[#2d3345] shadow-xl">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffe600] text-[#0a0a0c] border border-black text-xs font-black tracking-wider uppercase shadow-[2px_2px_0px_0px_#0a0a0c]">
        <Trophy className="w-4 h-4 text-black" /> Honor & Recognition
      </div>

      <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-serif leading-tight">
        Outstanding Achievement in Graphic Design & Digital Innovation
      </h3>

      <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
        Awarded for exceptional visual storytelling, creative strategy, and technical execution across digital branding and graphic communications.
      </p>

      <div className="space-y-4 pt-2">
        <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#232736] border-2 border-slate-700">
          <div className="p-2.5 rounded-xl bg-[#ffe600] border border-black text-[#0a0a0c]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-extrabold text-white">First Rank in Institutional Creative Design</h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Recognized for designing lead event banners, identity branding, and multimedia assets.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#232736] border-2 border-slate-700">
          <div className="p-2.5 rounded-xl bg-[#ffe600] border border-black text-[#0a0a0c]">
            <Star className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-extrabold text-white">Excellence in Typography & Layout</h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Honored for high precision poster compositions and brand identity guidelines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwardDetails;
