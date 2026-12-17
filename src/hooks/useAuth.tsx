"use client";

import {
  useState,
  useEffect,
  useRef,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import type { User, Session, AuthChangeEvent } from "@supabase/supabase-js";
import { supabase } from "@lib/supabaseClient";

const ADMIN_ROLE_CHECK_TIMEOUT_MS = 12_000;

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAdmin: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string) => Promise<{ data: unknown }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function checkAdminRole(userId: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .maybeSingle();

    if (error) {
      console.error("Error checking admin role:", error);
      return false;
    }
    return !!data;
  } catch (err) {
    console.error("Error checking admin role:", err);
    return false;
  }
}

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => {
      setTimeout(() => resolve(fallback), ms);
    }),
  ]);
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const applyGenerationRef = useRef(0);
  const lastResolvedUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const applyAuthState = async (
      nextSession: Session | null,
      event?: AuthChangeEvent
    ) => {
      const generation = ++applyGenerationRef.current;

      const nextUser = nextSession?.user ?? null;
      setSession(nextSession);
      setUser(nextUser);

      if (!nextUser) {
        lastResolvedUserIdRef.current = null;
        setIsAdmin(false);
        if (!cancelled && generation === applyGenerationRef.current) {
          setIsLoading(false);
        }
        return;
      }

      const sameUser =
        lastResolvedUserIdRef.current !== null &&
        lastResolvedUserIdRef.current === nextUser.id;

      // Token rotation for the same user — do not re-query user_roles or we can falsely clear admin on timeout
      if (sameUser && event === "TOKEN_REFRESHED") {
        if (!cancelled && generation === applyGenerationRef.current) {
          setIsLoading(false);
        }
        return;
      }

      // Only clear admin when the signed-in user changed (not on token refresh for same user)
      if (!sameUser) {
        setIsAdmin(false);
      }

      const adminOk = await withTimeout(
        checkAdminRole(nextUser.id),
        ADMIN_ROLE_CHECK_TIMEOUT_MS,
        false
      );

      if (cancelled || generation !== applyGenerationRef.current) return;

      lastResolvedUserIdRef.current = nextUser.id;
      setIsAdmin(adminOk);
      setIsLoading(false);
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      void applyAuthState(nextSession, event);
    });

    // Avoid also calling getSession() here: it can resolve after the listener and apply a stale
    // null session, which clears the user and breaks admin pages intermittently.

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signUp = async (email: string, password: string) => {
    const { data } = await supabase.auth.signUp({ email, password });
    return { data };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{ user, session, isAdmin, isLoading, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
