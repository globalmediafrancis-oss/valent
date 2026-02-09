import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface BackgroundMusicProps {
  shouldPlay: boolean;
}

const BackgroundMusic: React.FC<BackgroundMusicProps> = ({ shouldPlay }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create a silent audio context as a placeholder
    // In production, replace with an actual music URL
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }
  }, []);

  useEffect(() => {
    if (shouldPlay && audioRef.current && !isPlaying) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Autoplay blocked, that's fine
      });
    }
  }, [shouldPlay, isPlaying]);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  if (!shouldPlay) return null;

  return (
    <button
      onClick={toggleMute}
      className="fixed top-4 right-4 z-[70] w-10 h-10 flex items-center justify-center rounded-full glass text-rose-900 hover:bg-white/80 transition-all"
      aria-label={isMuted ? 'Unmute music' : 'Mute music'}
    >
      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
    </button>
  );
};

export default BackgroundMusic;
