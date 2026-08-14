import React from "react";
import { Palette, Code, Cpu, Award, Zap, Layers } from "lucide-react";

export const skills = [
  { name: "Graphic Design", icon: Palette },
  { name: "Canva, Figma", icon: Palette },
  { name: "Affinity Designer", icon: Layers },
  { name: "React & JavaScript", icon: Code },
  { name: "GSAP Animations", icon: Zap },
  { name: "MCA Engineering", icon: Cpu },
];

export const AboutVisual = () => {
  return (
    <div className="gsap-reveal relative">
      <div className="relative p-6 sm:p-8 rounded-3xl bg-[#1e212d] border-2 border-[#2d3345] shadow-xl space-y-6">
        <h4 className="text-xl font-extrabold text-white flex items-center gap-2 border-b-2 border-[#2d3345] pb-4">
          <Zap className="w-5 h-5 text-[#ffe600]" /> Creative Skill Matrix
        </h4>

        <div className="grid grid-cols-2 gap-4">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <div
                key={i}
                className="p-4 rounded-2xl bg-[#232736] border-2 border-slate-700 hover:border-[#ffe600] transition-all duration-300 group cursor-default shadow-[3px_3px_0px_0px_rgba(0,0,0,0.3)]"
              >
                <Icon className="w-6 h-6 text-[#ffe600] mb-2 group-hover:scale-110 transition-transform" />
                <h5 className="text-sm font-bold text-white group-hover:text-[#ffe600] transition-colors">
                  {skill.name}
                </h5>
              </div>
            );
          })}
        </div>

        {/* Tools tag cloud */}
        <div className="pt-4 border-t-2 border-[#2d3345]">
          <p className="text-xs font-black uppercase tracking-wider text-slate-300 mb-3">
            Core Toolkit & Software
          </p>
          <div className="flex flex-wrap gap-2">
            {["Figma", "Canva", "React.js", "Tailwind CSS", "GSAP", "Affinity", "Git"].map((tool, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-[#232736] text-white border border-slate-700 hover:bg-[#ffe600] hover:text-[#0a0a0c] hover:border-black transition-all cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutVisual;
