import { useCarrito } from '../CarritoContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Carrito() {
    const { carrito, eliminarProducto, cambiarCantidad, total, vaciarCarrito } = useCarrito();
    const navigate = useNavigate();

    const finalizarCompra = () => {
        alert("¡Muchas gracias por su compra!, Complete los datos en el formulario de contacto y nos pondremos en contacto con usted a la brevedad.");
        vaciarCarrito();
        navigate('/contacto');
    };

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Carrito de Compras</h2>
            {carrito.length === 0 ? (
                <div className="text-center">
                    <p className="text-xl mb-4">El carrito está vacío.</p>
                    <Link to="/productos">
                        <button className="bg-blue-500 text-white font-semibold py-2 px-6 rounded hover:bg-blue-600">
                            Ver Productos
                        </button>
                    </Link>
                </div>
            ) : (
                <>
                    <ul className="space-y-4">
                        {carrito.map(producto => (
                            <li key={producto.id} className="border p-4 rounded-lg shadow flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-lg">{producto.nombre}</h3>
                                    <p className="text-gray-600">${producto.precio} x {producto.cantidad}</p>
                                    <p className="font-semibold">Subtotal: ${Number(producto.precio * producto.cantidad).toFixed(3)}</p>
                                </div>
                                <div className="flex gap-2 items-center">
                                    <button 
                                        onClick={() => cambiarCantidad(producto.id, -1)} 
                                        className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
                                    >
                                        -
                                    </button>
                                    <span className="font-bold">{producto.cantidad}</span>
                                    <button 
                                        onClick={() => cambiarCantidad(producto.id, 1)} 
                                        className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
                                    >
                                        +
                                    </button>
                                    <button 
                                        onClick={() => eliminarProducto(producto.id)} 
                                        className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 ml-2"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6 border-t pt-4">
                        <h3 className="text-2xl font-bold text-right">Total: ${total.toFixed(3)}</h3>
                        <div className="flex justify-center gap-4 mt-4">
                            <Link to="/productos">
                                <button className="bg-amber-400 text-white font-semibold py-2 px-6 rounded hover:bg-amber-500">
                                    Seguir Comprando
                                </button>
                            </Link>
                            <button 
                                onClick={finalizarCompra}
                                className="bg-green-500 text-white font-semibold py-2 px-6 rounded hover:bg-green-600"
                            >
                                Finalizar Compra
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}