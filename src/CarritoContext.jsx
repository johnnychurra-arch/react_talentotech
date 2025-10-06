/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext } from 'react';

const CarritoContext = createContext();

export function useCarrito() {
    const context = useContext(CarritoContext);
    if (!context) {
        throw new Error('useCarrito debe usarse dentro de CarritoProvider');
    }
    return context;
}

export function CarritoProvider({ children }) {
    const [carrito, setCarrito] = useState([]);

    function agregarProducto(producto) {
        setCarrito(prevCarrito => {
            const existe = prevCarrito.find(item => item.id === producto.id);
            if (existe) {
                return prevCarrito.map(item =>
                    item.id === producto.id
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            }
            return [...prevCarrito, { ...producto, cantidad: 1 }];
        });
    }

    function eliminarProducto(id) {
        setCarrito(prevCarrito => prevCarrito.filter(p => p.id !== id));
    }

    function cambiarCantidad(id, delta) {
        setCarrito(prevCarrito =>
            prevCarrito.map(p =>
                p.id === id
                    ? { ...p, cantidad: Math.max(1, p.cantidad + delta) }
                    : p
            )
        );
    }

    function vaciarCarrito() {
        setCarrito([]);
    }

    const total = carrito.reduce((sum, p) => sum + p.precio * p.cantidad, 0);

    const value = {
        carrito,
        agregarProducto,
        eliminarProducto,
        cambiarCantidad,
        vaciarCarrito,
        total
    };

    return (
        <CarritoContext.Provider value={value}>
            {children}
        </CarritoContext.Provider>
    );
}