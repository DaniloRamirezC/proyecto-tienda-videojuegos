"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import loginImg from "../assets/img/login-gaming.jpg"
import { useAuth } from "../context/AuthContext";

const IniciarSesion = () =>{

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string>("");
    const [enviando, setEnviando] = useState<boolean>(false);

    const {iniciarSesion} = useAuth()
    const router = useRouter();

    useEffect(() => {
    if (!error) return;

    const timer = setTimeout(() => {
      setError(""); 
    }, 4000);

    return () => clearTimeout(timer);
  }, [error]);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setEnviando(true);

    try {
      const response = await fetch("http://localhost:8081/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          contrasena: password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const mensaje =
          errorData?.message ||
          errorData?.error ||
          "Correo o contraseña mal ingresados";
        throw new Error(mensaje);
      }

      // Recibe AuthResponseDTO: { token, idUsuario, nombre, email, rol }
      const data = await response.json();

      // Guarda el JWT y los datos en el contexto y localStorage
      iniciarSesion(data);

      // Redirige al inicio de la tienda
      router.push("/");
    } catch (err: unknown) {
      if (err instanceof Error) {
        if(
            err.message === "Failed to fetch" ||
            err.message.toLowerCase().includes("fetch")
        ) {
            setError("No se pudo conectar con el servicio de autenticación");
        } else{
            setError(err.message);
        }
      } else {
        setError("Error al conectar con el servidor de autenticación");
      }
    } finally {
      setEnviando(false);
    }
  };

    return(
        <main className="py-8 max-w-4xl mx-auto space-y-6">
            <div className="bg-white border border-zinc-200 rounded-xl shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
                <div className="hidden md:flex self-start bg-white-100 items-center justify-center p-6 border-r border-zinc-100">
                    <Image
                    src={loginImg}
                    alt="Logo Retrogaming"
                    className="w-full h-auto object-contain rounded"
                    />
                </div>

                <div className="p-8 flex flex-col justify-center relative min-h-[300px]">
                    <h2 className="text-2xl font-bold text-center mb-6 text-zinc-800">
                        Iniciar sesión
                    </h2>
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg p-3 mb-4 flex justify-between items-center">
                            <strong>¡Error!</strong> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-zinc-600 mb-1">
                                Correo electrónico
                            </label>
                            <input
                                type="email"
                                required
                                placeholder="ejemplo@correo.cl"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border border-zinc-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-zinc-600 mb-1">
                                Contraseña
                            </label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border border-zinc-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div className="flex justify-between items-center text-xs text-blue-600">
                            <Link href="/crear-sesion" className="hover:underline">
                                ¿No tienes cuenta? Regístrate
                            </Link>
                            <a href="/#" className="hover:underline text-zinc-500">
                                ¿Olvidaste tu contraseña?
                            </a>
                        </div>

                        <button
                            type="submit"
                            disabled = {enviando}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded text-sm transition-colors"
                        >
                           {enviando ? "Ingresando..." : "Iniciar sesión"}
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );

}
export default IniciarSesion;