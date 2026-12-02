"use client";

import { useState, useEffect } from "react";

const Contacto = () => {
  const [nombreContacto, setNombreContacto] = useState("");
  const [emailContacto, setEmailContacto] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [exito, setExito] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() =>{
    if(!exito && !error) return;

    const timer = setTimeout(() =>{
      setExito(false);
      setError(null);
    },4000);
    return () => clearTimeout(timer);
  },[exito,error]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) =>{
    e.preventDefault();
    setError(null);
    setExito(false);

    if(!nombreContacto.trim() || !emailContacto.trim() || !mensaje.trim()){
      setError("Por favor, completa todos los campos");
      return;
    }

    try{
      setEnviando(true);
      const response = await fetch("http://localhost:8084/api/contactos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombreContacto: nombreContacto.trim(),
          emailContacto: emailContacto.trim(),
          mensaje: mensaje.trim()
        }),
      });

      if(!response.ok){
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || `Error al enviar el mensaje (${response.status})`
        );
      }
      setExito(true);
      setNombreContacto("");
      setEmailContacto("");
      setMensaje("");
    }catch(err: unknown){
      const msg = err instanceof Error ? err.message: "Error de conexión con el servidor";
      setError(msg);
    }finally{
      setEnviando(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black py-10 px-4">
      
      {/* Tarjeta contenedora: abre aquí y NO lleva "/>" */}
      <div className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-10">
        <h2 className="mb-6 text-center text-2xl font-bold text-zinc-900 dark:text-white">
          Contacto
        </h2>

        {exito && (
          <div className="mb-4 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-center text-sm font-medium text-emerald-800">
            ¡Mensaje enviado con éxito! Te responderemos a la brevedad.
            </div>
        )}

        {error && (
          <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-center text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="nombreContacto" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Nombre
            </label>
            <input
              type="text"
              id="nombreContacto"
              required
              maxLength={120}
              value={nombreContacto}
              onChange={(e) => setNombreContacto(e.target.value)}
              placeholder="Tu nombre"
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="emailContacto" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
            </label>
            <input
              type="email"
              id="emailContacto"
              required
              maxLength={180}
              value={emailContacto}
              onChange={(e) => setEmailContacto(e.target.value)}
              placeholder="Tu correo electrónico"
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="mensaje" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Mensaje
            </label>
            <textarea
              id="mensaje"
              rows={5}
              required
              maxLength={5000}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Tu mensaje"
              className="w-full resize-none rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={enviando}
              className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              {enviando ? "Enviando..." : "Enviar"}
            </button>
          </div>
        </form>
      </div> 
      {/* Aquí cierra la tarjeta contenedora */}

    </div>
  );
};

export default Contacto;