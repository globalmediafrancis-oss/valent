import React, { useState } from 'react';
import { Heart, Plus, ArrowRight, Sparkles } from 'lucide-react';

interface LoveJarProps {
  personalization: {
    userName: string;
    partnerName: string;
    memories: string;
    isOnboarded: boolean;
  };
  onComplete: () => void;
}

const prefilledNotes = [
  'The way you scrunch your nose when you laugh',
  'How you always save the last bite for me',
  'Your voice when you say my name',
  'The way you hold my hand a little tighter in crowds',
  'How you always know exactly what to say',
  'Your patience when I tell the same story twice',
  'The little notes you leave for me to find',
  'How your eyes light up when you talk about your passions',
  'The way you dance when you think nobody is watching',
  'Your hugs that feel like coming home',
  'How you make even the ordinary feel extraordinary',
  'The sound of your heartbeat against my ear',
];

const noteColors = [
  'bg-rose-100 text-rose-900',
  'bg-amber-50 text-amber-900',
  'bg-pink-100 text-pink-900',
  'bg-red-50 text-red-900',
  'bg-orange-50 text-orange-900',
  'bg-rose-50 text-rose-900',
];

const LoveJar: React.FC<LoveJarProps> = ({ personalization, onComplete }) => {
  const [revealedNotes, setRevealedNotes] = useState<number[]>([]);
  const [currentNote, setCurrentNote] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const pullNote = () => {
    const remaining = prefilledNotes
      .map((_, i) => i)
      .filter((i) => !revealedNotes.includes(i));

    if (remaining.length === 0) return;

    const randomIndex = remaining[Math.floor(Math.random() * remaining.length)];
    const newRevealed = [...revealedNotes, randomIndex];
    setRevealedNotes(newRevealed);
    setCurrentNote(randomIndex);

    if (newRevealed.length >= 6 && !completed) {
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
            <Sparkles className="w-4 h-4 text-rose-400" />
            <p className="text-[10px] uppercase tracking-[0.5em] font-sans font-semibold text-rose-400">
              Chapter IV
            </p>
          </div>
          <h2 className="text-4xl md:text-5xl font-script text-rose-900">
            Jar of Love
          </h2>
          <p className="text-sm font-serif italic text-rose-700/60">
            Pull a note and discover why I love you, {personalization.partnerName}
          </p>
        </div>

        {/* Jar visualization */}
        <div className="glass rounded-3xl p-6 md:p-8 relative overflow-hidden">
          {/* Jar contents */}
          <div className="flex flex-wrap gap-1.5 justify-center min-h-[120px] items-end">
            {prefilledNotes.map((_, i) => {
              const isRevealed = revealedNotes.includes(i);
              return (
                <div
                  key={i}
                  className={`h-6 rounded transition-all duration-500 ${
                    isRevealed
                      ? 'w-0 opacity-0'
                      : `w-6 ${noteColors[i % noteColors.length]} opacity-70`
                  }`}
                  style={{
                    transform: `rotate(${(i * 7 - 20) % 40}deg)`,
                  }}
                />
              );
            })}
          </div>

          {/* Pull button */}
          <button
            onClick={pullNote}
            disabled={revealedNotes.length >= prefilledNotes.length}
            className="mt-4 w-full py-3 glass rounded-xl flex items-center justify-center gap-2 text-rose-900 hover:bg-white/80 transition-all disabled:opacity-30 group"
          >
            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
            <span className="text-xs font-sans uppercase tracking-[0.2em] font-semibold">
              Pull a Note ({revealedNotes.length}/{Math.min(6, prefilledNotes.length)})
            </span>
          </button>
        </div>

        {/* Current revealed note */}
        {currentNote !== null && (
          <div className="glass rounded-2xl p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-4">
              <Heart className="w-6 h-6 fill-rose-400 text-rose-400 mx-auto" />
              <p className="text-lg md:text-xl font-serif italic text-rose-900 leading-relaxed">
                "{prefilledNotes[currentNote]}"
              </p>
              <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-rose-400">
                Reason #{revealedNotes.indexOf(currentNote) + 1}
              </p>
            </div>
          </div>
        )}

        {/* Revealed notes mini-list */}
        {revealedNotes.length > 1 && (
          <div className="flex flex-wrap gap-2 justify-center">
            {revealedNotes.map((noteIdx, i) => (
              <button
                key={noteIdx}
                onClick={() => setCurrentNote(noteIdx)}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-sans font-bold transition-all ${
                  currentNote === noteIdx
                    ? 'bg-rose-900 text-white'
                    : 'bg-rose-100 text-rose-900 hover:bg-rose-200'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}

        {/* Completion message */}
        {completed && (
          <div className="space-y-4 animate-in fade-in zoom-in-95 duration-500">
            <p className="text-sm font-serif italic text-rose-700/60">
              There are a million more reasons, but the biggest one is simply... you.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoveJar;
