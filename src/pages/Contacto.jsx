import React from 'react';

export default function Contacto() {
return (
<section className="max-w-xl mx-auto p-6 bg-gradient-to-r from-lime-500 to-blue-600 rounded-lg shadow-md mt-8">
    <h2 class="h2contacto">Contacto</h2>
    
    <form className="flex flex-col gap-4">
    <input
        type="text"
        placeholder="Nombre"
        required    
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder-pink-400 placeholder-opacity-80"
    />
    <input
        type="email"
        placeholder="Correo electrónico"
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder-pink-400 placeholder-opacity-80"

    />
    <textarea
        rows="4"
        placeholder="Mensaje"
        className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder-pink-400 placeholder-opacity-80"
    ></textarea>
    <button
        type="submit"
        className="bg-amber-400 text-white font-semibold py-2 px-6 rounded hover:bg-amber-500 transition transform hover:scale-105 duration-300 cursor-pointer"
    >
        Enviar
    </button>
    </form>
</section>
);
}