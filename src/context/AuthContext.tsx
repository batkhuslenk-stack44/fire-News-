"use client"

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth as useFirebaseAuth, useFirestore, useUser } from '@/firebase';
import { doc, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { signOut as firebaseSignOut } from 'firebase/auth';

interface UserProfile {
  uid: string;
  username: string;
  email: string;
  isAdmin: boolean;
  createdAt: any;
}

interface AuthContextType {
  currentUser: any;
  userProfile: UserProfile | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const auth = useFirebaseAuth();
  const db = useFirestore();
  const { user: currentUser, isUserLoading } = useUser();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isUserLoading) return;

    if (currentUser) {
      const userDocRef = doc(db, 'users', currentUser.uid);
      
      const unsubProfile = onSnapshot(userDocRef, (docSnap) => {
        if (docSnap.exists()) {
          setUserProfile(docSnap.data() as UserProfile);
          setLoading(false);
        } else {
          // Шинэ хэрэглэгч бүртгэх
          const newProfile = {
            uid: currentUser.uid,
            username: currentUser.displayName || currentUser.email?.split('@')[0] || 'Хэрэглэгч',
            email: currentUser.email || '',
            isAdmin: false, // Анхдагч байдлаар админ биш
            createdAt: serverTimestamp(),
          };
          setDoc(userDocRef, newProfile, { merge: true });
          setUserProfile(newProfile as any);
          setLoading(false);
        }
      });
      
      return () => unsubProfile();
    } else {
      setUserProfile(null);
      setLoading(false);
    }
  }, [currentUser, isUserLoading, db]);

  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  return (
    <AuthContext.Provider value={{ currentUser, userProfile, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
