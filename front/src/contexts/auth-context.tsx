"use client";

import { AlertWindow } from "@/components/alert-window";
import { useRouter } from "next/navigation";
import { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction } from "react";

type User = {
  id_user: number;
  name: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  requireAuth: (action: () => void) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({ children, initialUser }: { children: ReactNode; initialUser: User | null; }) {
  const [user, setUser] = useState<User | null>(initialUser);
  const [open, setOpen] = useState<boolean>(false);

  const router = useRouter();

  const isAuthenticated = !!user;

  function requireAuth(action: () => void) {
    if (!isAuthenticated) {
      setOpen(true);
      return;
    }

    action();
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated,
        requireAuth,
      }}
    >
      {children}

      <AlertWindow
        type="info"
        title="Deseja realizar login?"
        description="É necessário realizar login para continuar com esta ação."
        action={() => {
          setOpen(false);
          router.push("/auth/sign-in");
        }}
        open={open}
        onOpenChange={setOpen}
      />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve estar dentro do AuthProvider");
  }

  return context;
}