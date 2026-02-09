import React, { useState, useCallback, useEffect } from 'react';
import { Heart, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Trophy, RotateCcw } from 'lucide-react';

interface LoveMazeProps {
  personalization: {
    userName: string;
    partnerName: string;
    memories: string;
    isOnboarded: boolean;
  };
  onWin: () => void;
  onNext: () => void;
}

// Simple 7x7 maze: 0 = path, 1 = wall, 2 = goal
const MAZE = [
  [0, 1, 0, 0, 0, 1, 0],
  [0, 1, 0, 1, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0],
  [1, 1, 0, 0, 0, 1, 0],
  [0, 0, 0, 1, 0, 0, 0],
  [0, 1, 1, 1, 0, 1, 0],
  [0, 0, 0, 0, 0, 1, 2],
];

const ROWS = MAZE.length;
const COLS = MAZE[0].length;

const LoveMaze: React.FC<LoveMazeProps> = ({ personalization, onWin, onNext }) => {
  const [playerPos, setPlayerPos] = useState({ row: 0, col: 0 });
  const [hasWon, setHasWon] = useState(false);
  const [moves, setMoves] = useState(0);
  const [trail, setTrail] = useState<string[]>(['0-0']);

  const move = useCallback(
    (dRow: number, dCol: number) => {
      if (hasWon) return;
      const newRow = playerPos.row + dRow;
      const newCol = playerPos.col + dCol;

      if (newRow < 0 || newRow >= ROWS || newCol < 0 || newCol >= COLS) return;
      if (MAZE[newRow][newCol] === 1) return;

      const newPos = { row: newRow, col: newCol };
      setPlayerPos(newPos);
      setMoves((m) => m + 1);
      setTrail((prev) => [...prev, `${newRow}-${newCol}`]);

      if (MAZE[newRow][newCol] === 2) {
        setHasWon(true);
        onWin();
      }
    },
    [playerPos, hasWon, onWin]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': case 'w': move(-1, 0); break;
        case 'ArrowDown': case 's': move(1, 0); break;
        case 'ArrowLeft': case 'a': move(0, -1); break;
        case 'ArrowRight': case 'd': move(0, 1); break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [move]);

  const resetMaze = () => {
    setPlayerPos({ row: 0, col: 0 });
    setHasWon(false);
    setMoves(0);
    setTrail(['0-0']);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto text-center px-4">
      <div className="reveal active space-y-6 w-full">
        {/* Header */}
        <div className="space-y-3">
          <p className="text-[10px] uppercase tracking-[0.5em] font-sans font-semibold text-rose-400">
            Chapter II
          </p>
          <h2 className="text-4xl md:text-5xl font-script text-rose-900">
            The Maze of Love
          </h2>
          <p className="text-sm font-serif italic text-rose-700/60">
            Find your way to {personalization.partnerName}'s heart
          </p>
        </div>

        {/* Maze Grid */}
        <div className="glass rounded-2xl p-4 md:p-6">
          <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
            {MAZE.map((row, rIdx) =>
              row.map((cell, cIdx) => {
                const isPlayer = playerPos.row === rIdx && playerPos.col === cIdx;
                const isGoal = cell === 2;
                const isWall = cell === 1;
                const isTrail = trail.includes(`${rIdx}-${cIdx}`);

                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className={`aspect-square rounded-md flex items-center justify-center transition-all duration-200 text-xs ${
                      isPlayer
                        ? 'bg-rose-900 scale-110 shadow-lg shadow-rose-900/30'
                        : isGoal
                        ? 'bg-rose-200 animate-pulse'
                        : isWall
                        ? 'bg-rose-950/10'
                        : isTrail
                        ? 'bg-rose-100'
                        : 'bg-white/50'
                    }`}
                  >
                    {isPlayer && <Heart className="w-3.5 h-3.5 fill-white text-white" />}
                    {isGoal && !isPlayer && <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />}
                  </div>
                );
              })
            )}
          </div>

          {/* Move counter */}
          <div className="mt-3 flex items-center justify-between text-[10px] font-sans uppercase tracking-widest text-rose-400">
            <span>Moves: {moves}</span>
            <button onClick={resetMaze} className="flex items-center gap-1 hover:text-rose-600 transition-colors">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>

        {/* Controls */}
        {!hasWon ? (
          <div className="flex flex-col items-center gap-1">
            <button onClick={() => move(-1, 0)} className="w-11 h-11 glass rounded-lg flex items-center justify-center hover:bg-white/80 active:scale-90 transition-all">
              <ArrowUp className="w-4 h-4 text-rose-900" />
            </button>
            <div className="flex gap-1">
              <button onClick={() => move(0, -1)} className="w-11 h-11 glass rounded-lg flex items-center justify-center hover:bg-white/80 active:scale-90 transition-all">
                <ArrowLeft className="w-4 h-4 text-rose-900" />
              </button>
              <button onClick={() => move(1, 0)} className="w-11 h-11 glass rounded-lg flex items-center justify-center hover:bg-white/80 active:scale-90 transition-all">
                <ArrowDown className="w-4 h-4 text-rose-900" />
              </button>
              <button onClick={() => move(0, 1)} className="w-11 h-11 glass rounded-lg flex items-center justify-center hover:bg-white/80 active:scale-90 transition-all">
                <ArrowRight className="w-4 h-4 text-rose-900" />
              </button>
            </div>
            <p className="text-[9px] font-sans text-rose-300 mt-2 tracking-widest uppercase">
              Use arrows or swipe
            </p>
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex items-center justify-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <p className="text-lg font-serif italic text-rose-900">
                You found your way to love!
              </p>
            </div>
            <p className="text-sm font-serif text-rose-700/60">
              Completed in {moves} moves
            </p>
            <button
              onClick={onNext}
              className="inline-flex items-center gap-2 px-6 py-3 bg-rose-900 text-white rounded-full text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-rose-800 transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoveMaze;
