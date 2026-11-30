"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";

export default function BotonesSesion() {
  const { usuario, cerrarSesion, cargando } = useAuth();

  if (cargando) {
    return <div className="h-9 w-48" />;
  }

  if (usuario) {
    return (
      <div className="flex items-center gap-3 flex-shrink-0">
        <span className="text-sm font-medium text-zinc-700">
          Hola, <strong className="text-zinc-900">{usuario.nombre}</strong>
        </span>

        {usuario.rol === "ADMIN" && (
          <Link
            href="/admin"
            className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
          >
            Panel Admin
          </Link>
        )}

        <button
          onClick={cerrarSesion}
          className="rounded-lg border border-red-600 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 cursor-pointer"
        >
          Cerrar Sesión
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 flex-shrink-0">
      <Link
        href="/iniciar-sesion"
        className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50"
      >
        Iniciar Sesión
      </Link>
      <Link
        href="/crear-sesion"
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        Crear Cuenta
      </Link>
    </div>
  );
}