import React, { useState } from 'react';
import { Gift, ArrowRight, Sparkles, Star, Heart } from 'lucide-react';

interface GiftVisualizerProps {
  personalization: {
    userName: string;
    partnerName: string;
    memories: string;
    isOnboarded: boolean;
  };
  onComplete: () => void;
}

const gifts = [
  {
    name: 'A Promise Ring',
    description: 'A symbol of my commitment to you, to our love, and to our future together. Every time you look at it, remember that my heart beats only for you.',
    icon: Heart,
    color: 'rose',
  },
  {
    name: 'A Night Under the Stars',
    description: 'A blanket, some candles, your favorite food, and the most beautiful sky above us. Just you and me, counting stars and making wishes.',
    icon: Star,
    color: 'amber',
  },
  {
    name: 'A Handwritten Journal',
    description: 'Filled with 365 reasons why I love you -- one for every day of the year. On hard days, open it and remember how deeply you are cherished.',
    icon: Sparkles,
    color: 'violet',
  },
];

const GiftVisualizer: React.FC<GiftVisualizerProps> = ({ personalization, onComplete }) => {
  const [currentGift, setCurrentGift] = useState<number | null>(null);
  const [unwrappedGifts, setUnwrappedGifts] = useState<number[]>([]);
  const [completed, setCompleted] = useState(false);

  const unwrapGift = (index: number) => {
    setCurrentGift(index);
    if (!unwrappedGifts.includes(index)) {
      const newUnwrapped = [...unwrappedGifts, index];
      setUnwrappedGifts(newUnwrapped);

      if (newUnwrapped.length === gifts.length && !completed) {
        setCompleted(true);
        setTimeout(() => onComplete(), 500);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-xl mx-auto text-center px-4">
      <div className="reveal active space-y-8 w-full">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Gift className="w-4 h-4 text-rose-400" />
            <p className="text-[10px] uppercase tracking-[0.5em] font-sans font-semibold text-rose-400">
              Chapter III
            </p>
          </div>
          <h2 className="text-4xl md:text-5xl font-script text-rose-900">
            Gifts of Love
          </h2>
          <p className="text-sm font-serif italic text-rose-700/60">
            Unwrap each gift I have for you, {personalization.partnerName}
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2">
          {gifts.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                unwrappedGifts.includes(i) ? 'w-8 bg-rose-900' : 'w-4 bg-rose-200'
              }`}
            />
          ))}
        </div>

        {/* Gift boxes */}
        <div className="grid grid-cols-3 gap-3">
          {gifts.map((gift, i) => {
            const isUnwrapped = unwrappedGifts.includes(i);
            const isCurrent = currentGift === i;
            const IconComponent = gift.icon;

            return (
              <button
                key={i}
                onClick={() => unwrapGift(i)}
                className={`glass rounded-2xl p-4 md:p-6 flex flex-col items-center gap-3 transition-all duration-500 ${
                  isCurrent
                    ? 'ring-2 ring-rose-900 shadow-xl scale-[1.02]'
                    : 'hover:shadow-lg hover:scale-[1.01]'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isUnwrapped ? 'bg-rose-900' : 'bg-rose-100'
                  }`}
                >
                  {isUnwrapped ? (
                    <IconComponent className="w-5 h-5 text-white" />
                  ) : (
                    <Gift className="w-5 h-5 text-rose-400" />
                  )}
                </div>
                <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-rose-900/60 font-semibold">
                  {isUnwrapped ? gift.name : `Gift ${i + 1}`}
                </p>
              </button>
            );
          })}
        </div>

        {/* Revealed Gift Detail */}
        {currentGift !== null && (
          <div className="glass rounded-2xl p-6 md:p-8 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-3">
              <h3 className="text-xl font-serif text-rose-900 font-semibold">
                {gifts[currentGift].name}
              </h3>
              <p className="text-sm md:text-base font-serif leading-relaxed text-rose-900/70 italic">
                {gifts[currentGift].description}
              </p>
            </div>
          </div>
        )}

        {/* Completion */}
        {completed && (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <p className="text-sm font-serif italic text-rose-700/60">
              Every gift is a piece of my heart, {personalization.partnerName}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GiftVisualizer;
