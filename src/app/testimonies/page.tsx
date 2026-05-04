"use client"

import React, { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { MessageSquare, Quote, Trash2, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Testimony {
  id: string;
  userId: string;
  username: string;
  title: string;
  content: string;
  imageUrl?: string;
  createdAt: any;
}

export default function TestimoniesPage() {
  const { currentUser, userProfile } = useAuth();
  const { toast } = useToast();
  const [testimonies, setTestimonies] = useState<Testimony[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'testimonies'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setTestimonies(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Testimony)));
    });
    return () => unsubscribe();
  }, []);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return toast({ variant: "destructive", title: "Нэвтэрнэ үү" });
    
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'testimonies'), {
        userId: currentUser.uid,
        username: userProfile?.username || 'Хэрэглэгч',
        title,
        content,
        createdAt: serverTimestamp()
      });
      setTitle(''); setContent('');
      toast({ title: "Амжилттай нийтлэгдлээ" });
    } catch (err) {
      toast({ variant: "destructive", title: "Алдаа гарлаа" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Устгахдаа итгэлтэй байна уу?')) {
      await deleteDoc(doc(db, 'testimonies', id));
      toast({ title: "Устгагдлаа" });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-headline font-black uppercase tracking-tighter italic mb-4">Гэрчлэлүүд</h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">Бурханы гайхамшигт ажлын түүхүүд</p>
        </div>

        {currentUser ? (
          <div className="bg-card border rounded-3xl p-8 mb-12 glass shadow-lg">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Quote className="h-6 w-6 text-primary" /> Өөрийн гэрчлэлийг хуваалцах
            </h2>
            <form onSubmit={handlePost} className="space-y-4">
              <div className="space-y-2">
                <Label className="uppercase text-[10px] font-black tracking-widest">Гарчиг</Label>
                <Input value={title} onChange={e => setTitle(e.target.value)} required placeholder="Гэрчлэлийн гарчиг..." />
              </div>
              <div className="space-y-2">
                <Label className="uppercase text-[10px] font-black tracking-widest">Агуулга</Label>
                <Textarea value={content} onChange={e => setContent(e.target.value)} required placeholder="Танд тохиолдсон гайхамшиг..." className="min-h-[150px]" />
              </div>
              <Button type="submit" disabled={submitting} className="w-full h-12 uppercase font-black tracking-widest">
                {submitting ? "Нийтэлж байна..." : "Нийтлэх"} <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        ) : (
          <div className="bg-muted/50 rounded-3xl p-8 mb-12 text-center border-2 border-dashed">
            <p className="text-sm font-medium text-muted-foreground mb-4">Гэрчлэл хуваалцахын тулд нэвтрэх шаардлагатай.</p>
            <Button asChild variant="outline" className="uppercase font-black tracking-widest">
              <a href="/login">Нэвтрэх</a>
            </Button>
          </div>
        )}

        <div className="space-y-8">
          {testimonies.map((item) => (
            <div key={item.id} className="bg-card border rounded-3xl overflow-hidden hover-lift shadow-sm">
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-primary">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.userId}`} />
                      <AvatarFallback>{item.username[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-black uppercase tracking-tighter">{item.username}</p>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
                        {item.createdAt?.toDate().toLocaleDateString('mn-MN') || 'Саяхан'}
                      </p>
                    </div>
                  </div>
                  {currentUser?.uid === item.userId && (
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <h3 className="text-2xl font-headline font-bold mb-4">{item.title}</h3>
                <div className="relative">
                  <Quote className="absolute -top-4 -left-4 h-12 w-12 text-primary/5 -z-1" />
                  <p className="text-muted-foreground leading-relaxed italic relative z-10 whitespace-pre-wrap">
                    "{item.content}"
                  </p>
                </div>
              </div>
              <div className="bg-muted/30 px-8 py-4 flex items-center justify-between">
                <Button variant="ghost" size="sm" className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" /> Сэтгэгдэл (0)
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
