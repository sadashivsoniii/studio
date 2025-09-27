
"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthChange, type FirebaseUser } from '@/lib/firebase/auth';
import { Loader2 } from 'lucide-react';
import type { User } from '@/types';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function getUserProfile(userId: string): Promise<User | null> {
  try {
    const userDocRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
      return { id: userDoc.id, ...userDoc.data() } as User;
    }
  } catch (error) {
    console.error("Error fetching user profile:", error);
  }
  return null;
}

async function createUserProfile(firebaseUser: FirebaseUser): Promise<User> {
    const newUser: User = {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || "New Neighbor",
        email: firebaseUser.email || "",
        avatarUrl: firebaseUser.photoURL || `https://i.pravatar.cc/150?u=${firebaseUser.uid}`,
        dataAiHint: 'profile person',
        postalCode: '90210', // Default postal code, should prompt user to update
        bio: 'Welcome to Neighborly! Tell your community a bit about yourself.',
        verified: false, // Default to not verified
        reviewCount: 0,
        averageRating: 0,
        completionRate: 0,
    };
    try {
      const userDocRef = doc(db, 'users', firebaseUser.uid);
      await setDoc(userDocRef, newUser, { merge: true }); // Use merge to be safe
    } catch (error) {
      console.error("Error creating user profile:", error);
    }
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
        // Try to fetch an existing profile
        let userProfile = await getUserProfile(fbUser.uid);
        
        // If no profile exists, create one
        if (!userProfile) {
          userProfile = await createUserProfile(fbUser);
        }
        
        setUser(userProfile);
        setLoading(false);
      } else {
        // User is signed out
        setUser(null);
        setLoading(false);
      }
    });

    // Cleanup subscription on unmount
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
