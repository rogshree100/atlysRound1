"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { saveUser, loadUser, loadRegisteredUsers, saveRegisteredUser, initializeDefaultPosts } from "../utils/sessionStore";
import { DEFAULT_USERS, AUTH_ERRORS } from "../constants/auth";
import { DEFAULT_POSTS } from "../constants/feed";

type User = { id: string; email: string; name?: string };

type AuthContextType = {
  user: User | null;
  error: string | null;
  isLoading: boolean;
  signIn: (email: string, password?: string) => Promise<void>;
  signUp: (email: string, password?: string, name?: string) => Promise<void>;
  signOut: () => void;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  error: null,
  isLoading: false,
  signIn: async () => {},
  signUp: async () => {},
  signOut: () => {},
  clearError: () => {},
});

const defaultUsers = DEFAULT_USERS;

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const existing = loadUser();
    if (existing) {
      queueMicrotask(() => setUser(existing));
    }
  }, []);

  const clearError = () => setError(null);

  const signIn = async (email: string, password?: string) => {
    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const match = defaultUsers.find(
        (u) => u.email === email && (!password || u.password === password)
      );
      if (match) {
        const u = { id: match.id, email: match.email, name: match.name };
        setUser(u);
        saveUser(u);
        
        const defaultPostsKey = match.id as keyof typeof DEFAULT_POSTS;
        if (DEFAULT_POSTS[defaultPostsKey]) {
          initializeDefaultPosts(match.id, [...DEFAULT_POSTS[defaultPostsKey]]);
        }
        return;
      }
      
      const registered = loadRegisteredUsers();
      const regMatch = registered.find((u) => u.email === email);
      if (regMatch) {
        setUser(regMatch);
        saveUser(regMatch);
        return;
      }
      setError(AUTH_ERRORS.USER_NOT_FOUND);
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email: string, password?: string, name?: string) => {
    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const existing = loadRegisteredUsers();
      if (existing.find(u => u.email === email)) {
        setError("User already exists");
        return;
      }

      const newUser = { 
        id: crypto.randomUUID(),
        email, 
        name: name || email.split("@")[0]
      };
      setUser(newUser);
      saveUser(newUser);
      saveRegisteredUser(newUser);
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = () => {
    setUser(null);
    saveUser(null);
    setError(null);
  };

  return (
    <AuthContext.Provider value={{ user, error, isLoading, signIn, signUp, signOut, clearError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  return ctx;
}
