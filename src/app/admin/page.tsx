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
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { uploadToCloudinary } from '@/lib/cloudinary';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Edit, Plus, FileImage } from 'lucide-react';
import Image from 'next/image';

export default function AdminPage() {
  const { userProfile, loading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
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
  }, [userProfile]);

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      console.log('[Image Selected]', {
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        type: file.type,
        previewUrl,
      });
    } else {
      setImagePreview(null);
      console.log('[Image Cleared]');
    }
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) return toast({ variant: "destructive", title: "Зураг сонгоно уу" });
    
    setSubmitting(true);
    console.log('[Upload Start]', { title, category, imageFile: imageFile.name });
    try {
      console.log('[Cloudinary] Uploading image...');
      const imageUrl = await uploadToCloudinary(imageFile);
      console.log('[Cloudinary] Upload success:', imageUrl);

      console.log('[Firestore] Saving news document...');
      const docRef = await addDoc(collection(db, 'news'), {
        title, excerpt, content, category, imageUrl,
        date: new Date().toLocaleDateString('mn-MN'),
        createdAt: serverTimestamp()
      });
      console.log('[Firestore] Document saved with ID:', docRef.id);

      toast({ title: "Мэдээ нэмэгдлээ ✅" });
      setTitle(''); setExcerpt(''); setContent(''); setCategory('');
      setImageFile(null); setImagePreview(null);
      setActiveTab('manage-news');
    } catch (err) {
      console.error('[Upload Error]', err);
      toast({ variant: "destructive", title: "Алдаа гарлаа", description: String(err) });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (confirm('Устгахдаа итгэлтэй байна уу?')) {
      await deleteDoc(doc(db, 'news', id));
      toast({ title: "Устгагдлаа" });
    }
  };

  const handleGenerateTestPost = async () => {
    setSubmitting(true);
    try {
      const dummyImageUrl = 'https://res.cloudinary.com/dtpelsmic/image/upload/v1777867410/xklkprbdm2moke5nlhgy.jpg';
      await addDoc(collection(db, 'news'), {
        title: "🔥 Автомат Тест Мэдээ - " + Math.floor(Math.random() * 1000),
        excerpt: "Энэхүү мэдээг холболт шалгах зорилгоор автоматаар үүсгэлээ. Firebase болон Cloudinary хэвийн ажиллаж байна.",
        content: "Амжилттай! Таны Firebase-ийн Authentication, Database, болон Storage бүрэн зөв холбогдож ажиллаж байна. Энэ мэдээг устгаж болно.",
        category: "Тест",
        imageUrl: dummyImageUrl,
        date: new Date().toLocaleDateString('mn-MN'),
        createdAt: serverTimestamp()
      });
      toast({ title: "Тест мэдээ амжилттай нэмэгдлээ ✅" });
      setActiveTab('manage-news');
    } catch (err) {
      console.error('[Generate Error]', err);
      toast({ variant: "destructive", title: "Алдаа гарлаа", description: String(err) });
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || !userProfile?.isAdmin) return null;

  return (
    <div className="min-h-screen bg-background pb-12">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-headline font-black uppercase tracking-tighter italic">Админ самбар</h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs mt-1">Системийн удирдлага</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid grid-cols-3 w-full max-w-2xl bg-muted/50 p-1">
            <TabsTrigger value="add-news" className="uppercase text-[10px] font-black tracking-widest">Мэдээ нэмэх</TabsTrigger>
            <TabsTrigger value="manage-news" className="uppercase text-[10px] font-black tracking-widest">Мэдээ удирдах</TabsTrigger>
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
                  <Label>Зураг</Label>
                  <div
                    className="border-2 border-dashed rounded-xl overflow-hidden hover:border-primary transition-colors cursor-pointer"
                    onClick={() => document.getElementById('news-image')?.click()}
                  >
                    <input
                      id="news-image"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={e => handleImageChange(e.target.files?.[0] || null)}
                    />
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
                        <p className="text-sm font-medium text-muted-foreground text-center">
                          Зураг чирж тавих эсвэл энд дарж сонгоно уу
                        </p>
                      </div>
                    )}
                  </div>
                  {imageFile && (
                    <p className="text-xs text-muted-foreground font-mono">
                      📎 {imageFile.name} — {(imageFile.size / 1024).toFixed(1)} KB
                    </p>
                  )}
                </div>

                <Button type="submit" disabled={submitting} className="w-full uppercase font-black tracking-widest h-12">
                  {submitting ? "Уншиж байна..." : "Нийтлэх"}
                </Button>

                <div className="pt-4 border-t mt-6">
                  <Button 
                    type="button" 
                    onClick={handleGenerateTestPost} 
                    disabled={submitting} 
                    variant="secondary" 
                    className="w-full uppercase font-bold tracking-widest h-12 bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"
                  >
                    🚀 АВТОМАТААР ТЕСТ МЭДЭЭ ОРУУЛАХ
                  </Button>
                  <p className="text-[10px] text-muted-foreground text-center mt-2 uppercase tracking-widest font-bold">
                    *Энэ товчийг дарснаар шууд бэлэн зураг, тексттэй мэдээ үүснэ.
                  </p>
                </div>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="manage-news">
            <div className="bg-card border rounded-2xl overflow-hidden glass">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="uppercase text-[10px] font-black tracking-widest">Зураг</TableHead>
                    <TableHead className="uppercase text-[10px] font-black tracking-widest">Гарчиг</TableHead>
                    <TableHead className="uppercase text-[10px] font-black tracking-widest">Огноо</TableHead>
                    <TableHead className="uppercase text-[10px] font-black tracking-widest text-right">Үйлдэл</TableHead>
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
                      <TableCell className="text-muted-foreground text-xs">{item.date}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteNews(item.id)} className="h-8 w-8 text-destructive">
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
             <div className="bg-card border rounded-2xl p-8 glass text-center">
                <Music className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Дуу удирдах хэсэг</h3>
                <p className="text-muted-foreground mb-6">Одоогоор энэ хэсэг хөгжүүлэгдэж байна.</p>
                <Button className="uppercase font-black tracking-widest"><Plus className="mr-2 h-4 w-4" /> Шинэ дуу нэмэх</Button>
             </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

const Music = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
  </svg>
);
