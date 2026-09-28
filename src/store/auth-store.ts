import { create } from 'zustand';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth';

import { auth, isFirebaseConfigured } from '@/lib/firebase';

export type AuthErrorCode =
  | 'invalidEmail'
  | 'invalidCredential'
  | 'emailInUse'
  | 'weakPassword'
  | 'tooManyRequests'
  | 'networkError'
  | 'notConfigured'
  | 'unknown';

type AuthState = {
  user: User | null;
  initializing: boolean;
  submitting: boolean;
  errorCode: AuthErrorCode | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signInAsGuest: () => void;
  clearError: () => void;
};

function mapAuthErrorCode(error: unknown): AuthErrorCode {
  const code = (error as { code?: string } | undefined)?.code ?? '';
  switch (code) {
    case 'auth/invalid-email':
      return 'invalidEmail';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'invalidCredential';
    case 'auth/email-already-in-use':
      return 'emailInUse';
    case 'auth/weak-password':
      return 'weakPassword';
    case 'auth/too-many-requests':
      return 'tooManyRequests';
    case 'auth/network-request-failed':
      return 'networkError';
    default:
      return 'unknown';
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  initializing: isFirebaseConfigured,
  submitting: false,
  errorCode: null,

  signIn: async (email, password) => {
    if (!isFirebaseConfigured) {
      set({ errorCode: 'notConfigured' });
      throw new Error('notConfigured');
    }
    set({ submitting: true, errorCode: null });
    try {
      await signInWithEmailAndPassword(auth!, email.trim(), password);
    } catch (error) {
      set({ errorCode: mapAuthErrorCode(error) });
      throw error;
    } finally {
      set({ submitting: false });
    }
  },

  signUp: async (name, email, password) => {
    if (!isFirebaseConfigured) {
      set({ errorCode: 'notConfigured' });
      throw new Error('notConfigured');
    }
    set({ submitting: true, errorCode: null });
    try {
      const credential = await createUserWithEmailAndPassword(auth!, email.trim(), password);
      if (name.trim()) {
        await updateProfile(credential.user, { displayName: name.trim() });
      }
    } catch (error) {
      set({ errorCode: mapAuthErrorCode(error) });
      throw error;
    } finally {
      set({ submitting: false });
    }
  },

  signOutUser: async () => {
    if (!isFirebaseConfigured) {
      set({ user: null });
      return;
    }
    await firebaseSignOut(auth!);
  },

  resetPassword: async (email) => {
    if (!isFirebaseConfigured) {
      set({ errorCode: 'notConfigured' });
      throw new Error('notConfigured');
    }
    set({ submitting: true, errorCode: null });
    try {
      await sendPasswordResetEmail(auth!, email.trim());
    } catch (error) {
      set({ errorCode: mapAuthErrorCode(error) });
      throw error;
    } finally {
      set({ submitting: false });
    }
  },

  signInAsGuest: () => {
    set({
      user: {
        uid: 'dev-guest',
        displayName: 'Guest',
        email: 'guest@local.preview',
      } as unknown as User,
      initializing: false,
      errorCode: null,
    });
  },

  clearError: () => set({ errorCode: null }),
}));

if (isFirebaseConfigured && auth) {
  onAuthStateChanged(auth, (user) => {
    useAuthStore.setState({ user, initializing: false });
  });
}
