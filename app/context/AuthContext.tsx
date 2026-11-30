"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface UsuarioSesion {
  idUsuario: number;
  nombre: string;
  email: string;
  rol: string; // "ADMIN" o "CLIENTE"
  token: string;
}

interface AuthContextType {
  usuario: UsuarioSesion | null;
  iniciarSesion: (datos: UsuarioSesion) => void;
  cerrarSesion: () => void;
  cargando: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioSesion | null>(null);
  const [cargando, setCargando] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const sesionGuardada = localStorage.getItem("retrogaming_sesion");
    if (sesionGuardada) {
      try {
        setUsuario(JSON.parse(sesionGuardada));
      } catch {
        localStorage.removeItem("retrogaming_sesion");
      }
    }
    setCargando(false);
  }, []);

  const iniciarSesion = (datos: UsuarioSesion) => {
    setUsuario(datos);
    localStorage.setItem("retrogaming_sesion", JSON.stringify(datos));
  };

  const cerrarSesion = () => {
    setUsuario(null);
    localStorage.removeItem("retrogaming_sesion");
    router.push("/iniciar-sesion");
  };

  return (
    <AuthContext.Provider value={{ usuario, iniciarSesion, cerrarSesion, cargando }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}