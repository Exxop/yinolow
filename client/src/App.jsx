import React from 'react';
import { 
  RouterProvider,
  createBrowserRouter, 
  createRoutesFromElements,
  Route, 
  Outlet,
  useLocation,
  ScrollRestoration 
} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
// import { ModalProvider } from './context/ModalContextttt';


import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home';
import Hero from './components/Hero'
import ProductDetail from './pages/ProductDetail';
import BottomSheet from './components/BottomSheet'
import SearchItem from './components/designLayouts/SearchItem'
// import SearchProducts from './componenets/SearchProducts';
import RouteListener from './components/RouteListener'
import { SearchProvider } from './context/SearchProvider';
import { ModalProvider } from './context/ModalProvider';
import { RequestProvider } from './context/RequestProvider';
import { CartProvider } from './context/CartProvider';
import RequestFormModal from './components/RequestFormModal';
import CartSheet from './components/CartSheet';
import SearchSheet from './components/SearchSheet';
import Cart from './pages/Cart';
import SearchProducts from './components/SearchProducts';


const Layout = () => {
  const location = useLocation(); // Get the current location object

  return (
    <div>
      <Navbar />
      {location.pathname === '/' && <Hero />}
      <ScrollRestoration />
      <Outlet />
      <Footer />
     
      <SearchSheet>
        <SearchItem />
      </SearchSheet>

      <BottomSheet>
        <ProductDetail />
      </BottomSheet>
      
      <CartSheet> 
        <Cart />
      </CartSheet>
      <RequestFormModal />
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
      <CartProvider>
        <SearchProvider>
          <RequestProvider>
            <Toaster position="bottom-center" />
            <div className="font-bodyFont">
              <RouterProvider router={router} />
            </div>
          </RequestProvider>
        </SearchProvider>
      </CartProvider>
    </ModalProvider>
  );
}

export default App;