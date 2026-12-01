"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image, { StaticImageData } from "next/image";
import citiesImg from "./assets/img/cities.png";
import zeldaImg from "./assets/img/zelda.jpg";
import marioImg from "./assets/img/supermario.jpg";
import minecraftImg from "./assets/img/minecraft.jpg";
import forniteImg from "./assets/img/fornite.jpg";
import redTemImg from "./assets/img/redtemp2.jpg";
import witchImg from "./assets/img/witcher3.jpg"
import residImg from "./assets/img/residentevil.jpg"
import louImg from "./assets/img/lastofus.jpg"
import gowImg from "./assets/img/godwar.jpg"
import gtaImg from "./assets/img/gta6.png"
import anicrossImg from "./assets/img/animalcross.jpg"

const productosIniciales: Record<string, StaticImageData> = {
  "The Legend of Zelda: Breath of the Wild": zeldaImg,
  "Super Mario Odyssey": marioImg,
  "Minecraft Legends": minecraftImg,
  "Fortnite Darkfire & Ice Bundle": forniteImg,
  "Red Dead Redemption 2": redTemImg,
  "Cities Skylines II": citiesImg,
  "The Witcher 3: Wild Hunt": witchImg,
  "Resident Evil Requiem": residImg,
  "The Last of Us: Part I": louImg,
  "God of War Ragnarok": gowImg,
  "Grand Theft Auto VI": gtaImg,
  "Animal Crossing: New Horizons": anicrossImg,
};

interface VideojuegoAPI {
  idVideojuego: number;
  nombreVideojuego: string;
  nombreCategoria: string;
  precio: number;
  stock: number;
}

interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  imagen: StaticImageData;
}

function Catalogo() {
  const searchParams = useSearchParams();
  const busqueda = searchParams.get("q") || "";
  const soloDisponibles = searchParams.get("disponibles") === "true";

  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() =>{
    const cargarCatalogo = async () =>{
      try{
        const res = await fetch("http://localhost:8082/api/videojuegos");
        if(!res.ok){
          throw new Error("No se pudo cargar el catálogo");
        }
        const data: VideojuegoAPI[] = await res.json();

        const adaptados: Producto[] = data.map((item) => ({
          id: item.idVideojuego, // ID real de PostgreSQL
          nombre: item.nombreVideojuego,
          categoria: item.nombreCategoria,
          precio: item.precio,
          stock: item.stock,
          imagen: productosIniciales[item.nombreVideojuego] || marioImg,
        }));
        setProductos(adaptados);
      }catch (error) {
        console.error("Error cargando catálogo:", error);
      } finally {
        setCargando(false);
      }
    };
    cargarCatalogo();
  },[]);

  const productosFiltrados = productos.filter((producto) => {
    const coincideTexto = 
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
      producto.categoria.toLowerCase().includes(busqueda.toLowerCase());

    const coincideStock = soloDisponibles ? producto.stock > 0 : true;

    return coincideTexto && coincideStock;
  });

  const carroProducto = (producto: Producto) => {
  const guardado = localStorage.getItem("cart");
  let cart = guardado ? JSON.parse(guardado) : [];

  const existente = cart.find((item: Producto & { cantidad: number }) => item.id === producto.id);

  if (existente) {
    if (existente.cantidad >= producto.stock) {
      alert(`No puedes agregar más de ${producto.stock} unidades de este juego.`);
      return;
    }
    existente.cantidad += 1;
  } else {
    cart.push({ ...producto, cantidad: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`"${producto.nombre}" fue añadido al carrito`);
};

  return (
   <div className="min-h-screen bg-gray-900 text-white">
    <main className="space-y-6 max-w-7xl mx-auto px-6 py-6">
      <div className="flex justify-between items-center border-b pb-3">
        <h3 className="font-bold text-3xl text-white">
          Novedades
        </h3>
        <p className="text-gray-400 text-sm mt-1">
            Explora los títulos disponibles en Retrogaming Haven.
        </p>
        {busqueda && (
          <span className="text-sm text-gray-400">
            Filtro: &quot;<strong className="text-purple-400">{busqueda}</strong>&quot;
          </span>
        )}
      </div>

      {cargando ? (
          <p className="text-center py-16 text-gray-400 text-sm">
            Cargando catálogo desde el servidor...
          </p>
        ) :productosFiltrados.length === 0 ? (
        <p className="text-center py-16 text-gray-400 text-sm">
          No se encontraron productos para tu búsqueda.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {productosFiltrados.map((item) => (
            <div
              key={item.id}
              className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden shadow-lg flex flex-col justify-between hover:border-purple-500 transition duration-300"
            >
              <div>
                <div className="h-80 w-full overflow-hidden rounded-t-lg bg-gray-900 relative">
                  <Image
                    src={item.imagen}
                    alt={item.nombre}
                    className="w-full h-full object-fill transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-4 pb-0">
                  <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider block mb-1">
                    {item.categoria}
                  </span>
                  <h4 className="font-bold text-base text-white line-clamp-2">{item.nombre}</h4>
                </div>
              </div>

              <div className="p-4 pt-3 border-t border-gray-700 mt-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-xl text-green-400">
                    ${item.precio.toLocaleString("es-CL")}
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      item.stock > 0 ? "text-green-500" : "text-red-400"
                    }`}
                  >
                    {item.stock > 0 ? `Stock: ${item.stock}` : "Agotado"}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={item.stock === 0}
                  onClick={() => carroProducto(item)}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-white text-xs font-bold py-2.5 rounded transition-colors"
                  >
                  {item.stock > 0 ? "Añadir al carrito" : "Sin Stock"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
   </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <Catalogo />
    </Suspense>
  );
}