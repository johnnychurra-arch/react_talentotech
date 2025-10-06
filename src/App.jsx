import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './pages/Navbar'
import Inicio from './pages/Inicio'
import Servicios from './pages/Servicios'
import Contacto from './pages/Contacto'
import Productos from './pages/productos'
import ProductoDetalle from './pages/ProductoDetalle'
import Footer from './pages/Footer'
import Carrito from './pages/Carrito'
import { CarritoProvider } from './CarritoContext'
import './App.css'

function App() {
  return (
    <CarritoProvider>
      <div className="bg-gradient-to-r from-lime-600 to-blue-600 p-4 text-center font-bold my-4 flex flex-col items-center gap-4">
        <h1 className="my-2 pb-3 font-press text-xl">Mi proyecto de Ejemplo</h1>
        <div className="flex gap-8">
          <a href="https://vite.dev" target="_blank" className="flex flex-col items-center">
            <img src={viteLogo} className="w-16 my-3" alt="Vite logo" />
            <p className="font-bold">Vite</p>
          </a>

          <a href="https://react.dev" target="_blank" className="flex flex-col items-center">
            <img src={reactLogo} className="w-16 my-4" alt="React logo" />
            <p className="font-bold">React</p>
          </a>
        </div>
      </div>
      <h1 className='bg-gradient-to-r from-blue-600 to-amber-300 text-black p-4 m-4 text-center text-4xl font-bold'>Esto es un Header!</h1>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/productos" element={<Productos />} />
          <Route path='/productos/:id' element={<ProductoDetalle />} />
          <Route path='/carrito' element={<Carrito />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </CarritoProvider>
  )
}

export default App