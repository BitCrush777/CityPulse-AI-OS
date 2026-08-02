import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  sendPasswordResetEmail as firebaseSendPasswordResetEmail,
  updateProfile as firebaseUpdateProfile
} from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import type { UserProfile } from '../types';

export type UserRole = 'Citizen' | 'Government Officer' | 'City Admin';

interface AuthContextType {
  user: UserProfile | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string, name: string, role: UserRole, phone?: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (data: { displayName?: string; photoURL?: string; phoneNumber?: string }) => Promise<void>;
  toggleRole: () => void;
  toastMessage: { type: 'success' | 'error' | 'info'; text: string } | null;
  setToast: (toast: { type: 'success' | 'error' | 'info'; text: string } | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  const showToast = (type: 'success' | 'error' | 'info', text: string) => {
    setToastMessage({ type, text });
    setTimeout(() => setToastMessage(null), 5000);
  };

  // Format Firebase Error Messages into clear user notifications
  const formatFirebaseError = (error: any): string => {
    console.error("[DEBUG] Firebase Error:", error);
    const code = error?.code || '';
    switch (code) {
      case 'auth/operation-not-allowed':
        return 'Email/Password sign-in is disabled in your Firebase Console. Go to Firebase Console -> Authentication -> Sign-in method -> Enable Email/Password.';
      case 'auth/email-already-in-use':
        return 'Email address is already registered in Firebase Console.';
      case 'auth/invalid-email':
        return 'Invalid email format entered.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters long.';
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'Invalid email or password. Please check credentials.';
      case 'auth/network-request-failed':
        return 'Network connection error. Check your connection.';
      case 'permission-denied':
        return 'Firestore database permission denied.';
      default:
        return error?.message || 'An error occurred during authentication.';
    }
  };

  // Firebase Auth State Listener
  useEffect(() => {
    console.log("[DEBUG] Initializing Firebase Auth Listener...");
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      console.log("[DEBUG] Current Authenticated User:", fbUser ? fbUser.email : "None");
      setFirebaseUser(fbUser);
      
      if (fbUser) {
        try {
          const userRef = doc(db, 'users', fbUser.uid);
          const userSnap = await getDoc(userRef);
          
          if (userSnap.exists()) {
            const data = userSnap.data();
            setUser({
              uid: fbUser.uid,
              email: fbUser.email || '',
              displayName: data.displayName || fbUser.displayName || 'User',
              role: data.role || 'Citizen',
              department: data.department,
              phoneNumber: data.phoneNumber || '',
              joinedDate: data.createdAt?.seconds ? new Date(data.createdAt.seconds * 1000).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
            });
            await updateDoc(userRef, { lastLogin: serverTimestamp(), status: 'active' }).catch(() => {});
          } else {
            // Document creation if missing
            const defaultUser: UserProfile = {
              uid: fbUser.uid,
              email: fbUser.email || '',
              displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
              role: 'Citizen',
              joinedDate: new Date().toISOString().split('T')[0]
            };
            setUser(defaultUser);
            await setDoc(userRef, {
              uid: fbUser.uid,
              displayName: defaultUser.displayName,
              email: defaultUser.email,
              role: 'Citizen',
              status: 'active',
              createdAt: serverTimestamp(),
              lastLogin: serverTimestamp()
            }).catch(e => console.error("[DEBUG] Firestore doc creation error:", e));
          }
        } catch (e) {
          console.error("[DEBUG] Firestore fetch error:", e);
          setUser({
            uid: fbUser.uid,
            email: fbUser.email || '',
            displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
            role: 'Citizen',
            joinedDate: new Date().toISOString().split('T')[0]
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    console.log("[DEBUG] Login started for:", email);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      console.log("[DEBUG] Login successful:", userCredential.user.uid);
      showToast('success', 'Logged in successfully via Firebase!');
    } catch (err: any) {
      const msg = formatFirebaseError(err);
      showToast('error', msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, pass: string, name: string, role: UserRole, phone?: string) => {
    setLoading(true);
    console.log("[DEBUG] Registration started for:", email, "Role:", role);
    try {
      // 1. Firebase Authentication User Creation
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      console.log("[DEBUG] Firebase Auth User Created UID:", res.user.uid);

      // 2. Update Firebase Auth Profile Name
      await firebaseUpdateProfile(res.user, { displayName: name });

      // 3. Save User Document to Firestore `users` collection
      const userDocData = {
        uid: res.user.uid,
        displayName: name,
        email: email,
        role: role,
        phoneNumber: phone || '',
        status: 'active',
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp()
      };

      await setDoc(doc(db, 'users', res.user.uid), userDocData);
      console.log("[DEBUG] Firestore Write Successful for collection `users` doc:", res.user.uid);

      const newUser: UserProfile = {
        uid: res.user.uid,
        email: email,
        displayName: name,
        role: role,
        phoneNumber: phone,
        joinedDate: new Date().toISOString().split('T')[0]
      };
      setUser(newUser);
      showToast('success', `Welcome ${name}! Account registered in Firebase.`);
    } catch (err: any) {
      const msg = formatFirebaseError(err);
      showToast('error', msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    console.log("[DEBUG] Password reset requested for:", email);
    try {
      await firebaseSendPasswordResetEmail(auth, email);
      showToast('success', 'Firebase reset link sent to ' + email);
    } catch (err: any) {
      const msg = formatFirebaseError(err);
      showToast('error', msg);
    }
  };

  const logout = async () => {
    console.log("[DEBUG] Logging out from Firebase...");
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setFirebaseUser(null);
      showToast('info', 'Signed out from Firebase Console.');
    } catch (err: any) {
      const msg = formatFirebaseError(err);
      showToast('error', msg);
    }
  };

  const updateUserProfile = async (data: { displayName?: string; photoURL?: string; phoneNumber?: string }) => {
    try {
      if (auth.currentUser && data.displayName) {
        await firebaseUpdateProfile(auth.currentUser, { displayName: data.displayName });
      }
      if (user) {
        const updated = { ...user, ...data };
        setUser(updated);
        if (auth.currentUser) {
          await updateDoc(doc(db, 'users', auth.currentUser.uid), data).catch(() => {});
        }
        showToast('success', 'Profile updated in Firebase!');
      }
    } catch (err: any) {
      showToast('error', formatFirebaseError(err));
    }
  };

  const toggleRole = () => {
    if (!user) return;
    const newRole: UserRole = user.role === 'Government Officer' ? 'Citizen' : 'Government Officer';
    setUser({ ...user, role: newRole });
    showToast('info', `Switched view persona to ${newRole}`);
  };

  return (
    <AuthContext.Provider value={{
      user,
      firebaseUser,
      loading,
      login,
      register,
      resetPassword,
      logout,
      updateUserProfile,
      toggleRole,
      toastMessage,
      setToast: setToastMessage
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
