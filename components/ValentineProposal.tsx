import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, X } from 'lucide-react';

interface ValentineProposalProps {
  personalization: {
    userName: string;
    partnerName: string;
    memories: string;
    isOnboarded: boolean;
  };
}

const ValentineProposal: React.FC<ValentineProposalProps> = ({ personalization }) => {
  const [answer, setAnswer] = useState<'yes' | 'no-escape' | null>(null);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noAttempts, setNoAttempts] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  const noButtonMessages = [
    'No',
    'Are you sure?',
    'Really sure?',
    'Think again...',
    'Last chance!',
    'You can\'t say no!',
    'I won\'t let you!',
    'Just say yes!',
  ];

  const handleNoHover = () => {
    const maxX = 200;
    const maxY = 100;
    setNoButtonPos({
      x: Math.random() * maxX * 2 - maxX,
      y: Math.random() * maxY * 2 - maxY,
    });
    setNoAttempts((prev) => Math.min(prev + 1, noButtonMessages.length - 1));
  };

  const handleYes = () => {
    setAnswer('yes');
    setShowCelebration(true);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-xl mx-auto text-center px-4">
      <div className="reveal active space-y-8 w-full">
        {!showCelebration ? (
          <>
            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                <p className="text-[10px] uppercase tracking-[0.5em] font-sans font-semibold text-rose-400">
                  The Final Chapter
                </p>
              </div>
              <h2 className="text-4xl md:text-5xl font-script text-rose-900">
                A Question
              </h2>
            </div>

            {/* The big question */}
            <div className="glass rounded-3xl p-8 md:p-12 space-y-8">
              <Heart className="w-16 h-16 fill-rose-500 text-rose-500 mx-auto animate-pulse" />
              
              <h3 className="text-3xl md:text-4xl font-script text-rose-900 leading-snug">
                {personalization.partnerName}, will you be my Valentine?
              </h3>

              <p className="text-sm font-serif italic text-rose-700/60">
                From {personalization.userName}, with all the love in the world
              </p>

              {/* Buttons */}
              <div className="flex items-center justify-center gap-6 pt-4 relative min-h-[80px]">
                <button
                  onClick={handleYes}
                  className="px-10 py-4 bg-rose-900 text-white rounded-full text-sm font-sans font-semibold uppercase tracking-[0.2em] hover:bg-rose-800 hover:scale-105 transition-all shadow-xl shadow-rose-900/20 z-10"
                >
                  Yes!
                </button>
                
                <button
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoHover}
                  onClick={handleNoHover}
                  className="px-8 py-4 bg-white/50 text-rose-900/50 rounded-full text-sm font-sans font-semibold uppercase tracking-[0.2em] border border-rose-200 transition-all z-10"
                  style={{
                    transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                    transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }}
                >
                  {noButtonMessages[noAttempts]}
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Celebration */
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
            {/* Sparkle burst */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Sparkles
                    key={i}
                    className="absolute w-4 h-4 text-amber-400 animate-ping"
                    style={{
                      transform: `rotate(${i * 45}deg) translateY(-40px)`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
              <Heart className="w-24 h-24 fill-rose-500 text-rose-500 animate-bounce relative z-10" />
            </div>

            <div className="space-y-4">
              <h2 className="text-[14vw] md:text-[8rem] font-script text-rose-900 leading-none">
                Yay!
              </h2>
              <p className="text-xl md:text-2xl font-serif italic text-rose-700">
                I knew you'd say yes!
              </p>
            </div>

            <div className="glass rounded-3xl p-8 space-y-4">
              <p className="text-base md:text-lg font-serif text-rose-900/70 leading-relaxed italic">
                "Thank you for being my love, my best friend, and my home. This Valentine's Day and every day after, my heart is completely, irrevocably yours."
              </p>
              <p className="font-script text-xl text-rose-700">
                ~ {personalization.userName}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-16 bg-rose-300/50"></div>
              <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
              <div className="h-px w-16 bg-rose-300/50"></div>
            </div>

            <p className="text-[10px] font-sans uppercase tracking-[0.5em] text-rose-400">
              Happy Valentine's Day, {personalization.partnerName}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ValentineProposal;
