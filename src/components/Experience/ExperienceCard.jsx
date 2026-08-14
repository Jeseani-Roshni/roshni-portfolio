import React from "react";
import { Briefcase, Building, Clock, Check } from "lucide-react";

export const ExperienceCard = ({ role, organization, duration, description, skills }) => {
  return (
    <div className="gsap-card relative group p-6 sm:p-8 rounded-3xl bg-[#1e212d] border-2 border-[#2d3345] hover:border-[#ffe600] transition-all duration-300 shadow-xl hover:shadow-[6px_6px_0px_0px_#ffe600] flex flex-col md:flex-row gap-6 justify-between items-start">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-[#ffe600] border-2 border-black flex items-center justify-center text-[#0a0a0c] group-hover:scale-105 transition-transform shadow-[2px_2px_0px_0px_#0a0a0c]">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white font-serif group-hover:text-[#ffe600] transition-colors">
              {role}
            </h3>
            <div className="flex items-center gap-2 text-sm text-slate-300 font-bold">
              <Building className="w-4 h-4 text-[#ffe600]" />
              <span>{organization}</span>
            </div>
          </div>
        </div>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-4 mb-6">
          {description}
        </p>

        {skills && (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold bg-[#232736] text-white border border-slate-700"
              >
                <Check className="w-3.5 h-3.5 text-[#ffe600]" /> {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffe600] text-[#0a0a0c] border border-black text-xs font-black tracking-wider uppercase whitespace-nowrap shadow-[3px_3px_0px_0px_#0a0a0c]">
        <Clock className="w-4 h-4 text-black" />
        <span>{duration}</span>
      </div>
    </div>
  );
};

export default ExperienceCard;
