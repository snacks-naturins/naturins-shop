import { Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const Home             = lazy(() => import('../pages/Home'));
const Productos        = lazy(() => import('../pages/Productos'));
const ProductoDetalle  = lazy(() => import('../pages/ProductoDetalle'));
const Carrito          = lazy(() => import('../pages/Carrito'));
const Checkout         = lazy(() => import('../pages/Checkout'));
const PedidoConfirmado = lazy(() => import('../pages/PedidoConfirmado'));
const Login            = lazy(() => import('../pages/Login'));
const Registro         = lazy(() => import('../pages/Registro'));
const MiCuenta         = lazy(() => import('../pages/MiCuenta'));
const MisPedidos       = lazy(() => import('../pages/MisPedidos'));
const Blog             = lazy(() => import('../pages/Blog'));
const BlogArticulo     = lazy(() => import('../pages/BlogArticulo'));
const Nosotros         = lazy(() => import('../pages/Nosotros'));
const Contacto         = lazy(() => import('../pages/Contacto'));

function PageSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-4 border-[#F1860B] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function AppRouter() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDF6E3]">
      <Header />
      <main className="flex-grow">
        <Suspense fallback={<PageSpinner />}>
          <Routes>
            <Route path="/"                            element={<Home />} />
            <Route path="/productos"                   element={<Productos />} />
            <Route path="/producto/:id"                element={<ProductoDetalle />} />
            <Route path="/carrito"                     element={<Carrito />} />
            <Route path="/checkout"                    element={<Checkout />} />
            <Route path="/pedido-confirmado/:numeroPedido" element={<PedidoConfirmado />} />
            <Route path="/login"                       element={<Login />} />
            <Route path="/registro"                    element={<Registro />} />
            <Route path="/mi-cuenta"                   element={<MiCuenta />} />
            <Route path="/mis-pedidos"                 element={<MisPedidos />} />
            <Route path="/blog"                        element={<Blog />} />
            <Route path="/blog/:slug"                  element={<BlogArticulo />} />
            <Route path="/nosotros"                    element={<Nosotros />} />
            <Route path="/contacto"                    element={<Contacto />} />
            <Route path="*"                            element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
