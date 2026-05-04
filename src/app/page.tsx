"use client"

import React, { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import GlobalPlayer from '@/components/media/GlobalPlayer';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Image from 'next/image';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  date: string;
}

export default function Home() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'news'), orderBy('createdAt', 'desc'), limit(10));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as NewsArticle));
      setArticles(newsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const mainArticle = articles[0];
  const sideArticles = articles.slice(1, 4);
  const remainingArticles = articles.slice(4);

  return (
    <div className="min-h-screen flex flex-col pb-20 lg:pb-0">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <section className="newspaper-grid mb-12">
          {loading ? (
            <div className="col-span-full grid grid-cols-1 md:grid-cols-3 gap-8">
              <Skeleton className="md:col-span-2 h-[400px] rounded-xl" />
              <div className="space-y-4">
                <Skeleton className="h-[120px] rounded-xl" />
                <Skeleton className="h-[120px] rounded-xl" />
                <Skeleton className="h-[120px] rounded-xl" />
              </div>
            </div>
          ) : articles.length > 0 ? (
            <>
              {/* Hero Article */}
              <Link href={`/article/${mainArticle.id}`} className="group block overflow-hidden rounded-2xl border bg-card hover-lift">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image 
                    src={mainArticle.imageUrl || `https://picsum.photos/seed/${mainArticle.id}/800/450`} 
                    alt={mainArticle.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="font-bold">{mainArticle.category}</Badge>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-3xl font-headline font-bold mb-4 leading-tight group-hover:text-primary transition-colors">
                    {mainArticle.title}
                  </h2>
                  <p className="text-muted-foreground line-clamp-3 mb-4">
                    {mainArticle.excerpt}
                  </p>
                  <div className="flex items-center text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                    <span>{mainArticle.date}</span>
                    <span className="mx-2">•</span>
                    <span>ИТГЭЛИЙН ГАЛ</span>
                  </div>
                </div>
              </Link>

              {/* Sidebar Articles */}
              <div className="space-y-6">
                {sideArticles.map((art) => (
                  <Link key={art.id} href={`/article/${art.id}`} className="group flex gap-4 hover-lift">
                    <div className="relative h-24 w-24 rounded-lg overflow-hidden flex-shrink-0">
                      <Image 
                        src={art.imageUrl || `https://picsum.photos/seed/${art.id}/200/200`} 
                        alt={art.title} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                      <h3 className="text-sm font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">
                        {art.title}
                      </h3>
                      <span className="text-[10px] text-muted-foreground mt-2 font-bold uppercase tracking-widest">{art.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <Flame className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-xl font-bold">Одоогоор мэдээ алга байна.</p>
              <p className="text-muted-foreground">Тун удахгүй шинэ мэдээ оруулна.</p>
            </div>
          )}
        </section>

        <section className="mb-12">
          <div className="flex items-center justify-between mb-8 border-b-2 border-primary pb-2">
            <h2 className="text-2xl font-black uppercase tracking-tighter">Шинэ мэдээллүүд</h2>
            <Link href="/news" className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">Бүгдийг үзэх</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {remainingArticles.map((art) => (
              <Link key={art.id} href={`/article/${art.id}`} className="group block bg-card rounded-2xl border overflow-hidden hover-lift h-full flex flex-col">
                <div className="relative aspect-[16/10]">
                  <Image src={art.imageUrl} alt={art.title} fill className="object-cover" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <Badge variant="outline" className="w-fit mb-3">{art.category}</Badge>
                  <h3 className="text-xl font-headline font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">{art.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{art.excerpt}</p>
                  <div className="mt-auto pt-4 border-t flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    <span>{art.date}</span>
                    <span>ИТГЭЛИЙН ГАЛ</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-muted py-12 border-t">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-2xl font-black uppercase italic mb-4">ITGELIIN GAL</h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mb-8">
            Монголын Христэд итгэгчдийн нэгдсэн мэдээ мэдээллийн портал. Сайн мэдээг түгээн дэлгэрүүлэгч.
          </p>
          <div className="flex justify-center space-x-6 mb-8 text-xs font-bold uppercase tracking-widest">
            <Link href="/" className="hover:text-primary transition-colors">Бидний тухай</Link>
            <Link href="/" className="hover:text-primary transition-colors">Холбоо барих</Link>
            <Link href="/" className="hover:text-primary transition-colors">Нууцлал</Link>
          </div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            © 2024 Итгэлийн Гал. Бүх эрх хуулиар хамгаалагдсан.
          </p>
        </div>
      </footer>

      <GlobalPlayer />
      <BottomNav />
    </div>
  );
}

const Flame = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);
