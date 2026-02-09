import React, { useEffect, useState } from 'react';
import { Heart, ChevronDown, Sparkles } from 'lucide-react';

interface HeroProps {
  personalization: {
    userName: string;
    partnerName: string;
    memories: string;
    isOnboarded: boolean;
  };
  onNav: () => void;
  onFirstInteraction: () => void;
}

const Hero: React.FC<HeroProps> = ({ personalization, onNav, onFirstInteraction }) => {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleBegin = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
      onFirstInteraction();
    }
    onNav();
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto text-center px-4">
      <div className={`reveal ${showContent ? 'active' : ''} space-y-8`}>
        {/* Decorative top */}
        <div className="flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-rose-300/50"></div>
          <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
          <div className="h-px w-12 bg-rose-300/50"></div>
        </div>

        {/* Subtitle */}
        <p className="text-[10px] uppercase tracking-[0.5em] font-sans font-semibold text-rose-400">
          A Private Love Story
        </p>

        {/* Main Title */}
        <div className="space-y-2">
          <h1 className="text-[16vw] md:text-[8rem] font-script leading-none text-rose-900 drop-shadow-sm">
            {personalization.partnerName}
          </h1>
          <p className="text-lg md:text-xl font-serif italic text-rose-700/70">
            &mdash; my everything &mdash;
          </p>
        </div>

        {/* Heart */}
        <div className="flex justify-center py-4">
          <Heart className="w-10 h-10 fill-rose-500 text-rose-500 animate-pulse" />
        </div>

        {/* Message */}
        <p className="text-base md:text-lg font-serif text-rose-900/70 max-w-md mx-auto leading-relaxed italic">
          "I made something special for you. Tap below to begin our story."
        </p>

        {/* From */}
        <p className="text-sm font-sans text-rose-400 tracking-widest uppercase">
          With all my love, {personalization.userName}
        </p>

        {/* CTA */}
        <button
          onClick={handleBegin}
          className="group relative inline-flex items-center gap-2 px-8 py-4 bg-rose-900 text-white rounded-full text-sm font-sans font-semibold uppercase tracking-[0.2em] hover:bg-rose-800 transition-all shadow-xl shadow-rose-900/20 mt-6"
        >
          <span>Open My Heart</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
          <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>

        {/* Year marker */}
        <p className="text-[9px] font-sans text-rose-300 tracking-[0.6em] uppercase pt-4">
          Valentine's Day {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
};

export default Hero;
