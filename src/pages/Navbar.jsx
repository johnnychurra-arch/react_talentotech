import { useState } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from '../CarritoContext';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { carrito } = useCarrito();
    const cantidadTotal = carrito.reduce((total, producto) => total + producto.cantidad, 0);

    return (
        <nav className="bg-gradient-to-r from-blue-800 to-lime-500 text-black px-4 py-6 relative">
            <div className="flex justify-end md:hidden pt-3">
                <button
                    className="text-black border-4 border-black p-2 rounded z-20"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    ☰
                </button>
            </div>

            <div
                className={`flex-col gap-4 mt-20 md:mt-0 md:flex md:flex-row md:gap-6 text-2xl font-bold justify-center items-center ${
                    isOpen ? "flex" : "hidden"
                } md:flex`}
            >
                <Link to="/" className="hover:text-white transform hover:scale-110 duration-300 border-8 border-violet-950 my-0.5 p-2">
                    Inicio
                </Link>
                <Link to="/servicios" className="hover:text-white transform hover:scale-110 duration-300 border-8 border-red-700 my-0.5 p-2">
                    Servicios
                </Link>
                <Link to="/contacto" className="hover:text-white transform hover:scale-110 duration-300 border-8 border-fuchsia-500 my-0.5 p-2">
                    Contacto
                </Link>
                <Link to="/productos" className="hover:text-white transform hover:scale-110 duration-300 border-8 border-amber-700 my-0.5 p-2">
                    Productos
                </Link>
                <Link to="/carrito" className="hover:text-white transform hover:scale-110 duration-300 border-8 border-green-600 my-0.5 p-2 relative">
                    🛒 Carrito 
                    {cantidadTotal > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold">
                            {cantidadTotal}
                        </span>
                    )}
                </Link>
            </div>
        </nav>
    );
}