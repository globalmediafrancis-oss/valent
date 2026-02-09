import React, { useState, useEffect } from 'react';
import { Heart, PenTool, ArrowRight, Sparkles } from 'lucide-react';

interface LoveLetterGeneratorProps {
  personalization: {
    userName: string;
    partnerName: string;
    memories: string;
    isOnboarded: boolean;
  };
  onComplete: () => void;
}

const prewrittenLetters = [
  {
    style: 'Classic',
    text: `My Dearest,

Every sunrise reminds me of the light you bring into my life. From the moment our paths crossed, I knew that my heart had found its home.

You are my calm in the storm, my laughter in silence, and my reason to believe in magic. Every day with you is a page in the most beautiful love story ever written.

I promise to cherish every moment, to hold your hand through every chapter, and to love you more with each passing heartbeat.

Forever yours.`,
  },
  {
    style: 'Poetic',
    text: `In the garden of my heart, you bloom eternal --
A rose that never fades, a song that never ends.
Your voice is the melody that weaves through my days,
Your smile, the constellation that guides my nights.

If I could bottle the way you make me feel,
I'd fill oceans with tenderness,
Paint skies with the warmth of your embrace,
And scatter stars made of your laughter.

You are poetry that writes itself,
A love letter sealed with forever.`,
  },
  {
    style: 'Playful',
    text: `Hey you,

Remember when I tried to be all cool and collected around you? Yeah, that lasted about five seconds. You had me from your very first smile.

You're the person who makes boring errands feel like adventures, who turns quiet nights into my favorite memories, and who somehow always knows exactly what I need.

I don't have all the fancy words, but I have this: you are my favorite person in the entire universe. And that's never, ever going to change.

PS: You still owe me a rematch. You know which one.`,
  },
];

const LoveLetterGenerator: React.FC<LoveLetterGeneratorProps> = ({ personalization, onComplete }) => {
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isSealed, setIsSealed] = useState(true);
  const [completed, setCompleted] = useState(false);

  const currentLetter = prewrittenLetters[currentLetterIndex];

  const openEnvelope = () => {
    setIsSealed(false);
    setTimeout(() => setIsRevealed(true), 400);
  };

  const nextLetter = () => {
    if (currentLetterIndex < prewrittenLetters.length - 1) {
      setIsRevealed(false);
      setIsSealed(true);
      setTimeout(() => {
        setCurrentLetterIndex((prev) => prev + 1);
      }, 300);
    } else if (!completed) {
      setCompleted(true);
      onComplete();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-xl mx-auto text-center px-4">
      <div className="reveal active space-y-8 w-full">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-2">
            <PenTool className="w-4 h-4 text-rose-400" />
            <p className="text-[10px] uppercase tracking-[0.5em] font-sans font-semibold text-rose-400">
              Chapter I
            </p>
          </div>
          <h2 className="text-4xl md:text-5xl font-script text-rose-900">
            Love Letters
          </h2>
          <p className="text-sm font-serif italic text-rose-700/60">
            Three letters, each a different shade of love for {personalization.partnerName}
          </p>
        </div>

        {/* Letter style indicator */}
        <div className="flex items-center justify-center gap-2">
          {prewrittenLetters.map((letter, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === currentLetterIndex
                  ? 'w-8 bg-rose-900'
                  : i < currentLetterIndex
                  ? 'w-4 bg-rose-300'
                  : 'w-4 bg-rose-200'
              }`}
            />
          ))}
        </div>

        {/* Envelope / Letter */}
        {isSealed ? (
          <button
            onClick={openEnvelope}
            className="glass rounded-2xl p-8 md:p-12 w-full cursor-pointer hover:shadow-xl transition-all group"
          >
            <div className="space-y-4">
              <Heart className="w-8 h-8 text-rose-400 mx-auto group-hover:fill-rose-400 transition-all" />
              <p className="text-lg font-serif italic text-rose-900/70">
                A {currentLetter.style} Letter
              </p>
              <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-rose-400">
                Tap to unseal
              </p>
            </div>
          </button>
        ) : (
          <div
            className={`glass rounded-2xl p-6 md:p-10 w-full text-left transition-all duration-700 ${
              isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-rose-100">
                <Sparkles className="w-3 h-3 text-rose-400" />
                <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-rose-400 font-semibold">
                  {currentLetter.style} Style
                </span>
              </div>
              <div className="font-serif text-sm md:text-base leading-relaxed text-rose-900/80 whitespace-pre-line">
                {currentLetter.text.replace('My Dearest', `My Dearest ${personalization.partnerName}`)}
              </div>
              <div className="text-right pt-4">
                <span className="font-script text-lg text-rose-700">
                  ~ {personalization.userName}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Next button */}
        {isRevealed && (
          <button
            onClick={nextLetter}
            className="group inline-flex items-center gap-2 px-6 py-3 bg-rose-900 text-white rounded-full text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-rose-800 transition-all"
          >
            <span>
              {currentLetterIndex < prewrittenLetters.length - 1 ? 'Next Letter' : 'Continue Our Story'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        )}
      </div>
    </div>
  );
};

export default LoveLetterGenerator;
