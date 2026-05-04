"use client"

import React, { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import GlobalPlayer from '@/components/media/GlobalPlayer';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { usePlayer } from '@/context/PlayerContext';
import { Play, Music } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Song {
  id: string;
  title: string;
  artist: string;
  audioUrl: string;
  imageUrl: string;
  duration: string;
}

export default function SongsPage() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const { playTrack, currentTrack, isPlaying, togglePlay } = usePlayer();

  useEffect(() => {
    const q = query(collection(db, 'worshipSongs'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const songsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Song));
      setSongs(songsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-headline font-black uppercase tracking-tighter italic mb-2">Магтан дуунууд</h1>
          <p className="text-muted-foreground uppercase tracking-widest font-bold text-xs border-l-4 border-primary pl-4 py-1">Сүнслэг дуу хөгжмийн ертөнц</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="aspect-square rounded-2xl bg-muted animate-pulse" />
                <div className="h-4 w-3/4 bg-muted animate-pulse" />
              </div>
            ))}
          </div>
        ) : songs.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {songs.map((song) => {
              const isCurrent = currentTrack?.id === song.id;
              return (
                <div key={song.id} className="group flex flex-col hover-lift">
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 shadow-xl border">
                    <Image src={song.imageUrl} alt={song.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button 
                        size="icon" 
                        variant="secondary" 
                        className="rounded-full h-14 w-14 bg-primary text-white scale-90 group-hover:scale-100 transition-transform"
                        onClick={() => isCurrent ? togglePlay() : playTrack(song, songs)}
                      >
                        {isCurrent && isPlaying ? (
                          <div className="flex items-end gap-1 h-6">
                            <div className="w-1 bg-white animate-[music-bar_0.5s_infinite_alternate]" />
                            <div className="w-1 bg-white animate-[music-bar_0.7s_infinite_alternate]" />
                            <div className="w-1 bg-white animate-[music-bar_0.4s_infinite_alternate]" />
                          </div>
                        ) : (
                          <Play className="h-6 w-6 ml-1" />
                        )}
                      </Button>
                    </div>
                    {isCurrent && (
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-accent text-black font-black uppercase text-[8px] tracking-tighter">Одоо тоглож байна</Badge>
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-sm truncate">{song.title}</h3>
                  <p className="text-xs text-muted-foreground truncate uppercase font-bold tracking-widest">{song.artist}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center glass rounded-3xl border border-dashed">
            <Music className="h-16 w-16 text-muted-foreground/30 mb-6" />
            <h2 className="text-2xl font-bold mb-2">Дууны жагсаалт хоосон байна</h2>
            <p className="text-muted-foreground">Тун удахгүй шинэ магтан дуунууд нэмэгдэнэ.</p>
          </div>
        )}
      </main>
      
      <style jsx global>{`
        @keyframes music-bar {
          from { height: 20%; }
          to { height: 80%; }
        }
      `}</style>
      
      <GlobalPlayer />
      <BottomNav />
    </div>
  );
}
