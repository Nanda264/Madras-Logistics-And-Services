import React from 'react';
import { Compass, Trophy, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const BrandPhilosophy: React.FC = () => {
  const cards = [
    {
      titleEnglish: "GOD",
      titleTamil: "இறைநம்பிக்கை",
      english: "Faith, Integrity and Responsibility",
      tamil: "இறைநம்பிக்கை, நேர்மை மற்றும் பொறுப்புணர்வு",
      icon: Compass,
      glow: "shadow-indigo-500/10 border-indigo-500/30",
      iconColor: "text-indigo-400 bg-indigo-500/10"
    },
    {
      titleEnglish: "VICTORY",
      titleTamil: "வெற்றி (VETRI)",
      english: "Success through Dedication and Excellence",
      tamil: "அர்ப்பணிப்பும் சிறப்பும் மூலம் வெற்றி",
      icon: Trophy,
      glow: "shadow-amber-500/10 border-amber-500/30",
      iconColor: "text-amber-400 bg-amber-500/10"
    },
    {
      titleEnglish: "PRIDE",
      titleTamil: "பெருமை",
      english: "Proud Service, Trusted Relationships",
      tamil: "பெருமையான சேவை, நம்பகமான உறவுகள்",
      icon: Heart,
      glow: "shadow-cyan-500/10 border-cyan-500/30",
      iconColor: "text-cyan-400 bg-cyan-500/10"
    }
  ];

  return (
    <div className="space-y-8 py-4 relative overflow-hidden">
      {/* Background glowing decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-transparent tracking-tight">
          Brand Philosophy
        </h2>
        <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold">
          MADRAS LOGISTICS &amp; SERVICES
        </p>
        <div className="h-0.5 w-16 bg-indigo-500 mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`glass-panel rounded-2xl p-6 flex flex-col justify-between items-center text-center border relative overflow-hidden shadow-lg ${card.glow}`}
          >
            <div className={`p-4 rounded-2xl mb-4 ${card.iconColor}`}>
              <card.icon className="w-8 h-8" />
            </div>

            <div className="space-y-4 w-full flex-1 flex flex-col justify-center">
              <div>
                <h3 className="text-lg font-bold text-white tracking-widest">{card.titleEnglish}</h3>
                <h4 className="text-xs text-indigo-300 font-bold uppercase tracking-widest mt-1">{card.titleTamil}</h4>
              </div>

              <div className="h-px bg-slate-800/80 w-12 mx-auto" />

              <div className="space-y-3">
                <p className="text-slate-200 text-sm font-semibold italic">
                  "{card.english}"
                </p>
                <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                  "{card.tamil}"
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Corporate Mission Banner */}
      <div className="max-w-3xl mx-auto glass-panel border border-white/5 rounded-xl p-5 text-center text-xs font-semibold text-slate-400 tracking-wider leading-relaxed uppercase">
        "Honoring our heritage while engineering secure global logistics pathways since establishment."
      </div>
    </div>
  );
};
