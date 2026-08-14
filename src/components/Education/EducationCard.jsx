import React from "react";
import { GraduationCap, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export const EducationCard = ({ degree, institution, period, description, highlights, isLatest }) => {
  return (
    <div className="gsap-card relative group p-6 sm:p-8 rounded-3xl bg-[#1e212d] border-2 border-[#2d3345] hover:border-[#ffe600] transition-all duration-300 shadow-xl hover:shadow-[6px_6px_0px_0px_#ffe600] flex flex-col justify-between hover:-translate-y-1">
      {/* Top accent badge */}
      {isLatest && (
        <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-[#ffe600] text-[#0a0a0c] border border-black text-[11px] font-black tracking-wider uppercase shadow-md">
          Current Pursuit
        </div>
      )}

      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#ffe600] border-2 border-black flex items-center justify-center text-[#0a0a0c] group-hover:scale-105 transition-transform shadow-[2px_2px_0px_0px_#0a0a0c]">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#ffe600] uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" /> {period}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white font-serif group-hover:text-[#ffe600] transition-colors">
              {degree}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-sm font-bold text-slate-300 mb-3">
          <MapPin className="w-4 h-4 text-[#ffe600]" /> {institution}
        </div>

        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          {description}
        </p>
      </div>

      {highlights && highlights.length > 0 && (
        <div className="pt-4 border-t-2 border-[#2d3345]">
          <div className="flex flex-wrap gap-2">
            {highlights.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold bg-[#232736] text-white border border-slate-700"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#ffe600]" /> {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EducationCard;
