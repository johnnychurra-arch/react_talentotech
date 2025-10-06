import { Link, useParams, useLocation } from "react-router-dom";
import { useCarrito } from "../CarritoContext";

export default function ProductoDetalle() {
    const { id } = useParams();
    const location = useLocation();
    const producto = location.state?.producto;
    const { agregarProducto } = useCarrito();

if (!producto) {
    return (
        <div>
            <p>No se pudo cargar el producto</p>
            <Link to="/productos">
                <button>Volver a Productos</button>
            </Link>
        </div>
    );
}

return (
<>
<h2 className="text-2xl font-bold text-center my-3">Detalles del Producto {id}</h2>

<div id="productoDetalle" className="max-w-sm mx-auto bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <img className="rounded-t-lg w-full h-64 object-cover" src={producto.avatar} alt={producto.nombre} />
    <div className="p-5">
    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{producto.nombre}</h5>
    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{producto.descripcion}</p>
    <p className="mb-3 font-semibold text-lg text-green-600 dark:text-green-400">Precio: ${producto.precio}</p>
    <button
        onClick={() => {
        agregarProducto(producto);
        alert("¡Producto agregado al carrito!");
        }}
        className="inline-flex items-center px-3 py-2 text-sm font-medium text-center justify-center text-white bg-green-600 rounded-lg hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 dark:bg-green-500 dark:hover:bg-green-600 dark:focus:ring-green-800 transition transform hover:scale-105 duration-300"
    >
        Comprar
    </button>
    </div>
</div>

<div className="flex justify-center mt-5">
    <Link to="/productos">
    <button className="bg-amber-400 text-white font-semibold py-2 px-6 rounded hover:bg-amber-500 transition transform hover:scale-105 duration-300 cursor-pointer">
        Volver
    </button>
    </Link>
</div>
</>
);
}