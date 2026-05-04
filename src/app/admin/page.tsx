"use client"

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { collection, query, orderBy, onSnapshot, doc, serverTimestamp } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useFirestore } from '@/firebase';
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { uploadToCloudinary } from '@/lib/cloudinary';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, FileImage, FileAudio, Loader2, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function AdminPage() {
  const { userProfile, loading: authLoading, currentUser } = useAuth();
  const db = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const storage = getStorage();
  
  const [activeTab, setActiveTab] = useState('add-news');
  const [news, setNews] = useState<any[]>([]);
  const [songs, setSongs] = useState<any[]>([]);
  
  // News Form State
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  // Song Form State
  const [songTitle, setSongTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [songImageFile, setSongImageFile] = useState<File | null>(null);
  
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && (!userProfile || !userProfile.isAdmin)) {
      router.push('/');
    }
  }, [userProfile, authLoading, router]);

  useEffect(() => {
    if (userProfile?.isAdmin) {
      const qNews = query(collection(db, 'news'), orderBy('createdAt', 'desc'));
      const unsubNews = onSnapshot(qNews, (snap) => setNews(snap.docs.map(d => ({id: d.id, ...d.data()}))));
      
      const qSongs = query(collection(db, 'worshipSongs'), orderBy('createdAt', 'desc'));
      const unsubSongs = onSnapshot(qSongs, (snap) => setSongs(snap.docs.map(d => ({id: d.id, ...d.data()}))));
      
      return () => { unsubNews(); unsubSongs(); };
    }
  }, [userProfile, db]);

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } else {
      setImagePreview(null);
    }
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) return toast({ variant: "destructive", title: "Зураг сонгоно уу" });
    
    setSubmitting(true);
    try {
      const imageUrl = await uploadToCloudinary(imageFile);
      addDocumentNonBlocking(collection(db, 'news'), {
        title, 
        excerpt, 
        content, 
        category, 
        imageUrl,
        date: new Date().toLocaleDateString('mn-MN'),
        createdAt: serverTimestamp()
      });

      toast({ title: "Мэдээ нэмэгдлээ ✅" });
      setTitle(''); setExcerpt(''); setContent(''); setCategory('');
      setImageFile(null); setImagePreview(null);
      setActiveTab('manage-news');
    } catch (err) {
      toast({ variant: "destructive", title: "Алдаа гарлаа", description: String(err) });
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddSong = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!audioFile || !songImageFile) return toast({ variant: "destructive", title: "Дуу болон зураг сонгоно уу" });
    
    setSubmitting(true);
    try {
      const audioRef = ref(storage, `songs/${Date.now()}_${audioFile.name}`);
      await uploadBytes(audioRef, audioFile);
      const audioUrl = await getDownloadURL(audioRef);
      const imageUrl = await uploadToCloudinary(songImageFile);
      
      addDocumentNonBlocking(collection(db, 'worshipSongs'), {
        title: songTitle,
        artist,
        audioUrl,
        imageUrl,
        duration: "0:00",
        userId: currentUser?.uid,
        createdAt: serverTimestamp()
      });
      
      toast({ title: "Дуу амжилттай нэмэгдлээ ✅" });
      setSongTitle(''); setArtist(''); setAudioFile(null); setSongImageFile(null);
      setActiveTab('manage-songs');
    } catch (err) {
      toast({ variant: "destructive", title: "Алдаа гарлаа" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleGenerateTestPost = async () => {
    setSubmitting(true);
    try {
      const dummyImageUrl = 'https://res.cloudinary.com/dtpelsmic/image/upload/v1777867410/xklkprbdm2moke5nlhgy.jpg';
      addDocumentNonBlocking(collection(db, 'news'), {
        title: "🔥 Автомат Тест Мэдээ - " + Math.floor(Math.random() * 1000),
        excerpt: "Энэхүү мэдээг холболт шалгах зорилгоор автоматаар үүсгэлээ.",
        content: "Амжилттай! Таны Firebase-ийн Authentication, Database, болон Storage бүрэн зөв холбогдож ажиллаж байна.",
        category: "Тест",
        imageUrl: dummyImageUrl,
        date: new Date().toLocaleDateString('mn-MN'),
        createdAt: serverTimestamp()
      });
      toast({ title: "Тест мэдээ амжилттай нэмэгдлээ ✅" });
      setActiveTab('manage-news');
    } catch (err) {
      toast({ variant: "destructive", title: "Алдаа гарлаа" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (coll: string, id: string) => {
    if (confirm('Устгахдаа итгэлтэй байна уу?')) {
      deleteDocumentNonBlocking(doc(db, coll, id));
      toast({ title: "Устгагдлаа" });
    }
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  if (!userProfile?.isAdmin) return null;

  return (
    <div className="min-h-screen bg-background pb-12">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-headline font-black uppercase tracking-tighter italic">Админ самбар</h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs mt-1">Системийн удирдлага</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid grid-cols-4 w-full max-w-3xl bg-muted/50 p-1">
            <TabsTrigger value="add-news" className="uppercase text-[10px] font-black tracking-widest">Мэдээ нэмэх</TabsTrigger>
            <TabsTrigger value="manage-news" className="uppercase text-[10px] font-black tracking-widest">Мэдээ удирдах</TabsTrigger>
            <TabsTrigger value="add-song" className="uppercase text-[10px] font-black tracking-widest">Дуу нэмэх</TabsTrigger>
            <TabsTrigger value="manage-songs" className="uppercase text-[10px] font-black tracking-widest">Дуу удирдах</TabsTrigger>
          </TabsList>

          <TabsContent value="add-news">
            <div className="max-w-3xl bg-card border rounded-2xl p-8 glass">
              <form onSubmit={handleAddNews} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Гарчиг</Label>
                    <Input value={title} onChange={e => setTitle(e.target.value)} required placeholder="Мэдээний гарчиг..." />
                  </div>
                  <div className="space-y-2">
                    <Label>Ангилал</Label>
                    <Input value={category} onChange={e => setCategory(e.target.value)} required placeholder="Жишээ: Соёл, Шашин..." />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Товч утга (Excerpt)</Label>
                  <Textarea value={excerpt} onChange={e => setExcerpt(e.target.value)} required placeholder="Богино тайлбар..." />
                </div>
                <div className="space-y-2">
                  <Label>Үндсэн агуулга</Label>
                  <Textarea value={content} onChange={e => setContent(e.target.value)} required placeholder="Дэлгэрэнгүй мэдээлэл..." className="min-h-[200px]" />
                </div>
                <div className="space-y-2">
                  <Label>Мэдээний зураг</Label>
                  <div 
                    className="border-2 border-dashed rounded-xl overflow-hidden hover:border-primary transition-colors cursor-pointer" 
                    onClick={() => document.getElementById('news-image')?.click()}
                  >
                    <input id="news-image" type="file" className="hidden" accept="image/*" onChange={e => handleImageChange(e.target.files?.[0] || null)} />
                    {imagePreview ? (
                      <div className="relative w-full aspect-video">
                        <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <p className="text-white text-sm font-bold">Зураг солих</p>
                        </div>
                      </div>
                    ) : (
                      <div className="p-8 flex flex-col items-center justify-center space-y-4">
                        <FileImage className="h-10 w-10 text-muted-foreground" />
                        <p className="text-sm font-medium text-muted-foreground text-center">Зураг сонгоно уу</p>
                      </div>
                    )}
                  </div>
                </div>
                <Button type="submit" disabled={submitting} className="w-full uppercase font-black tracking-widest h-12">
                  {submitting ? <Loader2 className="animate-spin mr-2" /> : "Нийтлэх"}
                </Button>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="add-song">
            <div className="max-w-3xl bg-card border rounded-2xl p-8 glass">
              <form onSubmit={handleAddSong} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Дууны нэр</Label>
                    <Input value={songTitle} onChange={e => setSongTitle(e.target.value)} required placeholder="Дууны нэр..." />
                  </div>
                  <div className="space-y-2">
                    <Label>Дуучин / Хамтлаг</Label>
                    <Input value={artist} onChange={e => setArtist(e.target.value)} required placeholder="Уран бүтээлч..." />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Дууны файл (Audio)</Label>
                    <div className="border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center space-y-2 hover:border-primary transition-colors cursor-pointer" onClick={() => document.getElementById('song-audio')?.click()}>
                      <input id="song-audio" type="file" className="hidden" accept="audio/*" onChange={e => setAudioFile(e.target.files?.[0] || null)} />
                      <FileAudio className="h-8 w-8 text-muted-foreground" />
                      <p className="text-xs font-medium text-muted-foreground text-center">{audioFile ? audioFile.name : "Аудио файл сонгоно уу"}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Дууны зураг (Cover)</Label>
                    <div className="border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center space-y-2 hover:border-primary transition-colors cursor-pointer" onClick={() => document.getElementById('song-image')?.click()}>
                      <input id="song-image" type="file" className="hidden" accept="image/*" onChange={e => setSongImageFile(e.target.files?.[0] || null)} />
                      <FileImage className="h-8 w-8 text-muted-foreground" />
                      <p className="text-xs font-medium text-muted-foreground text-center">{songImageFile ? songImageFile.name : "Ковер зураг сонгоно уу"}</p>
                    </div>
                  </div>
                </div>
                <Button type="submit" disabled={submitting} className="w-full uppercase font-black tracking-widest h-12">
                  {submitting ? <Loader2 className="animate-spin mr-2" /> : "Дуу нэмэх"}
                </Button>

                <div className="pt-4 border-t mt-6">
                  <Button 
                    type="button" 
                    onClick={handleGenerateTestPost} 
                    disabled={submitting} 
                    variant="secondary" 
                    className="w-full uppercase font-bold tracking-widest h-12 bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"
                  >
                    <Sparkles className="mr-2 h-4 w-4" /> АВТОМАТААР ТЕСТ МЭДЭЭ ОРУУЛАХ
                  </Button>
                </div>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="manage-news">
            <div className="bg-card border rounded-2xl overflow-hidden glass">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Зураг</TableHead>
                    <TableHead>Гарчиг</TableHead>
                    <TableHead>Ангилал</TableHead>
                    <TableHead className="text-right">Үйлдэл</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {news.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="relative h-12 w-16 rounded-md overflow-hidden">
                          <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                        </div>
                      </TableCell>
                      <TableCell className="font-bold">{item.title}</TableCell>
                      <TableCell className="text-muted-foreground text-xs">{item.category}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleDelete('news', item.id)} className="h-8 w-8 text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="manage-songs">
             <div className="bg-card border rounded-2xl overflow-hidden glass">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Ковер</TableHead>
                    <TableHead>Нэр</TableHead>
                    <TableHead>Уран бүтээлч</TableHead>
                    <TableHead className="text-right">Үйлдэл</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {songs.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="relative h-12 w-12 rounded-md overflow-hidden">
                          <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                        </div>
                      </TableCell>
                      <TableCell className="font-bold">{item.title}</TableCell>
                      <TableCell className="text-muted-foreground text-xs">{item.artist}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleDelete('worshipSongs', item.id)} className="h-8 w-8 text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
