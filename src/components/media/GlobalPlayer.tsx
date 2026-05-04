"use client"

import React, { useState } from 'react';
import { usePlayer } from '@/context/PlayerContext';
import { Play, Pause, SkipBack, SkipForward, Volume2, ChevronUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import Image from 'next/image';

const GlobalPlayer = () => {
  const { 
    currentTrack, isPlaying, progress, currentTime, duration, 
    volume, togglePlay, playNext, playPrev, setVolume, seek 
  } = usePlayer();
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (!currentTrack) return null;

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`fixed bottom-16 md:bottom-0 left-0 right-0 z-50 transition-all duration-300 ${isCollapsed ? 'translate-y-24' : 'translate-y-0'}`}>
      <div className="container mx-auto px-4 pb-2 md:pb-4">
        <div className="bg-card border shadow-2xl rounded-t-2xl md:rounded-xl overflow-hidden glass">
          <div className="h-1 bg-muted w-full">
            <div 
              className="h-full bg-accent transition-all duration-300" 
              style={{ width: `${progress}%` }}
              onClick={(e) => {
                const rect = (e.currentTarget as HTMLElement).parentElement!.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                seek((clickX / rect.width) * 100);
              }}
            />
          </div>
          
          <div className="p-3 md:p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative h-12 w-12 rounded-lg overflow-hidden flex-shrink-0 shadow-lg">
                <Image 
                  src={currentTrack.imageUrl || `https://picsum.photos/seed/music/200/200`}
                  alt={currentTrack.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{currentTrack.title}</p>
                <p className="text-xs text-muted-foreground truncate">{currentTrack.artist}</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 flex-1 max-w-md hidden md:flex">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={playPrev} className="h-8 w-8">
                  <SkipBack className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon" onClick={togglePlay} className="h-10 w-10 rounded-full bg-primary text-primary-foreground">
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={playNext} className="h-8 w-8">
                  <SkipForward className="h-4 w-4" />
                </Button>
              </div>
              <div className="w-full flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground w-8 text-right font-mono">{formatTime(currentTime)}</span>
                <Slider 
                  value={[progress]} 
                  max={100} 
                  step={0.1}
                  onValueChange={(val) => seek(val[0])}
                  className="flex-1"
                />
                <span className="text-[10px] text-muted-foreground w-8 font-mono">{formatTime(duration)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 w-24">
                <Volume2 className="h-4 w-4 text-muted-foreground" />
                <Slider 
                  value={[volume]} 
                  max={1} 
                  step={0.01}
                  onValueChange={(val) => setVolume(val[0])}
                />
              </div>
              <Button variant="ghost" size="icon" onClick={togglePlay} className="md:hidden">
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(!isCollapsed)}>
                {isCollapsed ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalPlayer;
