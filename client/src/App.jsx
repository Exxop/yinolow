// src/App.jsx
import React from 'react';
import { RouterProvider, createBrowserRouter, createRoutesFromElements, Route, Outlet, ScrollRestoration } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ModalProvider } from './context/ModalContext';
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home';
import Hero from './components/Hero'
import ProductDetail from './pages/ProductDetail';
import BottomSheet from './components/BottomSheet'
// import SearchModalOverlay from './componenets/designLayouts/SearchModalOverlay'
// import SearchProducts from './componenets/SearchProducts';
import RouteListener from './components/RouteListener'


const Layout = () => {
  return (
    <div>
      <Navbar />
      
      {location.pathname === '/' && <Hero />}
      <ScrollRestoration />
      <Outlet />
      <Footer />
      {/* <SearchModalOverlay /> */}
      <BottomSheet>
        <ProductDetail />
      </BottomSheet>
      <RouteListener />
    </div>
  );
};

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="/products/:id/:slug" element={<ProductDetail />} />
    </Route>
  )
);

function App() {
  return (
    <ModalProvider>
      <Toaster position="bottom-center" />
      <div className="font-bodyFont">
        <RouterProvider router={router} />
      </div>
    </ModalProvider>
  );
}

export default App;