import { onAuthStateChanged } from "firebase/auth";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { auth } from "@/services/firebase";
import * as firebaseAuth from "@/services/firebaseAuth";
import type { PublicUser } from "@/services/firebaseAuth";

type LoginResult =
  | { success: true }
  | { success: false; error: "NOT_FOUND" | "WRONG_PASSWORD" };

type RegisterResult =
  | { success: true }
  | { success: false; error: "ALREADY_EXISTS" };

interface AuthContextValue {
  user: PublicUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  checkAccountExists: (phone: string) => Promise<boolean>;
  login: (phone: string, password: string) => Promise<LoginResult>;
  register: (input: {
    phone: string;
    password: string;
    name: string;
    age: number;
  }) => Promise<RegisterResult>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // onAuthStateChanged fires once Firebase has fully restored the session
    // from device storage. This is the correct way to detect persistence —
    // auth.currentUser is null until this callback runs, which is why a
    // one-time check always caused a forced re-login after app restart.
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const sessionUser = await firebaseAuth.getSessionUser();
        setUser(sessionUser);
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  const checkAccountExists = useCallback(async (phone: string) => {
    return firebaseAuth.accountExists(phone);
  }, []);

  const login = useCallback(
    async (phone: string, password: string): Promise<LoginResult> => {
      const result = await firebaseAuth.login(phone, password);
      if (result.success) {
        setUser(result.user);
        return { success: true };
      }
      return {
        success: false,
        error: result.error as "NOT_FOUND" | "WRONG_PASSWORD",
      };
    },
    [],
  );

  const register = useCallback(
    async (input: {
      phone: string;
      password: string;
      name: string;
      age: number;
    }): Promise<RegisterResult> => {
      const result = await firebaseAuth.register(input);
      if (result.success) {
        setUser(result.user);
        return { success: true };
      }
      return { success: false, error: "ALREADY_EXISTS" };
    },
    [],
  );

  const logout = useCallback(async () => {
    await firebaseAuth.logout();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: user !== null,
      checkAccountExists,
      login,
      register,
      logout,
    }),
    [user, isLoading, checkAccountExists, login, register, logout],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
