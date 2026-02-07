import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    onAuthStateChanged,
    User,
    signInWithPopup,
    GoogleAuthProvider,
    signOut,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { UserProfile, UserRole } from '../types';

interface AuthContextType {
    user: User | null;
    profile: UserProfile | null;
    loading: boolean;
    signInWithGoogle: () => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let unsubscribeProfile = () => { };

        const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
            setUser(firebaseUser);
            unsubscribeProfile(); // Stop previous profile listener if any

            if (firebaseUser) {
                const docRef = doc(db, 'users', firebaseUser.uid);

                // Initialize profile if it doesn't exist
                const docSnap = await getDoc(docRef);
                if (!docSnap.exists()) {
                    const newProfile: UserProfile = {
                        name: firebaseUser.displayName || 'Nouvel Utilisateur',
                        role: UserRole.USER,
                        whatsapp: '',
                        ministry: '',
                        email: firebaseUser.email || ''
                    };
                    await setDoc(docRef, newProfile);
                }

                // Listen for real-time changes
                unsubscribeProfile = onSnapshot(docRef, (snap) => {
                    if (snap.exists()) {
                        setProfile(snap.data() as UserProfile);
                    }
                }, (error) => {
                    console.error("Profile sync error:", error);
                });
            } else {
                setProfile(null);
            }
            setLoading(false);
        });

        return () => {
            unsubscribeAuth();
            unsubscribeProfile();
        };
    }, []);

    const signInWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
    };

    const logout = async () => {
        await signOut(auth);
    };

    return (
        <AuthContext.Provider value={{ user, profile, loading, signInWithGoogle, logout }}>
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
