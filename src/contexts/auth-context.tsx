
"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthChange, type FirebaseUser } from '@/lib/firebase/auth';
import { mockUsers, type User } from '@/lib/mock-data'; // Using mock for profile data for now
import { Loader2 } from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function getUserProfile(userId: string): Promise<User | null> {
  const userDocRef = doc(db, 'users', userId);
  const userDoc = await getDoc(userDocRef);
  if (userDoc.exists()) {
    return userDoc.data() as User;
  }
  return null;
}

async function createUserProfile(firebaseUser: FirebaseUser): Promise<User> {
    const newUser: User = {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || "Neighbor",
        email: firebaseUser.email || "",
        avatarUrl: firebaseUser.photoURL || undefined,
        postalCode: '90210', // Default postal code
        bio: 'Welcome to Neighborly!',
        verified: false,
        reviewCount: 0,
        averageRating: 0,
        completionRate: 0,
    };
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    await setDoc(userDocRef, newUser);
    return newUser;
}


export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthChange(async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        setLoading(true);
        let userProfile = await getUserProfile(fbUser.uid);
        if (!userProfile) {
          // If profile doesn't exist, it's a new user. Create their profile.
          userProfile = await createUserProfile(fbUser);
        }
        setUser(userProfile);
        setLoading(false);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
     return (
      <div className="flex h-screen w-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthContextProvider');
  }
  return context;
}

// Add email to user type
declare module '@/types' {
    interface User {
        email?: string;
    }
}
