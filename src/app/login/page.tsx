"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/layout/Header';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Амжилттай нэвтэрлээ", description: "Тавтай морилно уу!" });
      router.push('/');
    } catch (error: any) {
      toast({ 
        variant: "destructive", 
        title: "Алдаа гарлаа", 
        description: "Имэйл эсвэл нууц үг буруу байна." 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 pt-20 flex justify-center">
        <div className="w-full max-w-md bg-card border rounded-2xl shadow-xl p-8 glass">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-headline font-black uppercase tracking-tighter mb-2">Нэвтрэх</h2>
            <p className="text-muted-foreground text-sm font-medium">ИТГЭЛИЙН ГАЛ порталд тавтай морил</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Имэйл хаяг</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="email@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Нууц үг</Label>
                <Link href="/reset-password" name="reset-password-link" className="text-xs text-primary hover:underline font-bold uppercase tracking-widest">
                  Мартасан?
                </Link>
              </div>
              <Input 
                id="password" 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full h-12 text-sm font-bold uppercase tracking-widest" disabled={loading}>
              {loading ? "Түр хүлээнэ үү..." : "Нэвтрэх"}
            </Button>
          </form>
          
          <div className="mt-8 text-center text-sm font-medium">
            <span className="text-muted-foreground">Бүртгэлгүй юу? </span>
            <Link href="/register" className="text-primary hover:underline font-bold uppercase tracking-widest text-xs">
              Шинээр бүртгүүлэх
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
