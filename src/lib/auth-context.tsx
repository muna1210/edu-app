"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  points: number;
  streak: number;
  rank: number;
  isTeacher: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (
    name: string,
    email: string,
    password: string,
    isTeacher: boolean
  ) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demo purposes
const mockUser: User = {
  id: "1",
  name: "Alex Chen",
  email: "alex@example.com",
  avatar: "/placeholder.svg?height=40&width=40",
  points: 2450,
  streak: 7,
  rank: 12,
  isTeacher: false,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (from localStorage for demo)
    const savedUser = localStorage.getItem("studyhub_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Mock login - in production this would call an API
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call

    const loggedInUser = { ...mockUser, email };
    setUser(loggedInUser);
    localStorage.setItem("studyhub_user", JSON.stringify(loggedInUser));
    setIsLoading(false);
  };

  const signup = async (
    name: string,
    email: string,
    password: string,
    isTeacher: boolean
  ) => {
    // Mock signup - in production this would call an API
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      avatar: "/placeholder.svg?height=40&width=40",
      points: 0,
      streak: 0,
      rank: 999,
      isTeacher,
    };
    setUser(newUser);
    localStorage.setItem("studyhub_user", JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("studyhub_user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
