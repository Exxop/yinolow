import {
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
  ScrollRestoration,
  useLocation,
  useNavigate
} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Navbar from "./componenets/Navbar";
import Footer from "./componenets/Footer";
import Home from './pages/Home';
import FooterLogo from './componenets/FooterLogo'; // Not used in Layout directly, but kept for context
import { useEffect, useRef, useState, useCallback } from 'react';
import ProductDetail from './pages/ProductDetail'; // The content for the modal AND the standalone page
import Hero from './componenets/Hero';
// import 'lazysizes';
// import 'lazysizes/plugins/attrchange/ls.attrchange';
import SearchModalOverlay from './componenets/designLayouts/SearchModalOverlay';
import SearchProducts from './componenets/SearchProducts';
import ModalOverlay from './componenets/designLayouts/ModalOverlay';
import { products } from './assets'; // Your product data
import ProductDetailLayout from './componenets/designLayouts/ProductDetailLayout';


const Layout = () => {
  const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const location = useLocation(); // Get the current location object
    
    

    // 1. State for the GLOBAL SEARCH MODAL
    const [showSearchModal, setIsSearchModalOpen] = useState(false);
    const handleOpenSearchModal = useCallback(() => setIsSearchModalOpen(true), []);
    const handleCloseSearchModal = useCallback(() => setIsSearchModalOpen(false), []);

    // 2. State for the GLOBAL PRODUCT DETAIL MODAL
    const [showProductModal, setShowProductModal] = useState(null);
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [selectedProductForModal, setSelectedProductForModal] = useState(null);
    const [modalRenderKey, setModalRenderKey] = useState(0); // New state for forcing re-render


    // const handleOpenProductModal = (product) => {
    //   setShowProductModal(product);
    //   setIsProductModalOpen(true); // optional if already open
    // };

  
    //grok
    const handleOpenProductModal = useCallback((product) => {
    console.log('handleOpenProductModal called for:', product.id, product.name); // Debug
    // Create a deep copy to ensure new reference
    const newProduct = JSON.parse(JSON.stringify(product));
    setShowProductModal(newProduct);
    setIsProductModalOpen(true);
    console.log('New showProductModal state:', newProduct); // Debug
  }, []);


    // const handleCloseProductModal = () => {
    //   setIsProductModalOpen(false);
    //   setShowProductModal(null);
    // };

    //grok
     const handleCloseProductModal = useCallback(() => {
      setIsProductModalOpen(false);
      setShowProductModal(null);
      setModalRenderKey(0);
    }, []);


  return (
    <div>
      <Navbar onSearchClick={handleOpenSearchModal}/>
      {location.pathname == '/' && <Hero />}
      <ScrollRestoration />
      {/* handleOpenModal, */}
      <Outlet context={{ 
        showSearchModal, 
        handleCloseSearchModal, 
        handleOpenProductModal
        }} 
      />
      <Footer />

      {/* Global Search Modal */}
      {showSearchModal && (
        <SearchModalOverlay onClose={handleCloseSearchModal}>
          <SearchProducts 
              onProductClick={(product) => {
                // console.log('Product clicked: ', product)
                navigate(`/products/${product.id}/${product.slug}`); // ✅ Navigate only
                // handleOpenModal(product);            // open product modal
                handleCloseSearchModal();            // close search overlay
              }}
          />
        </SearchModalOverlay>
      )}


      {/* Global Product Detail Modal */}
      {showProductModal && (
        <ModalOverlay onClose={handleCloseProductModal}>
            <ProductDetail 
              key={`product-${showProductModal.id}`}
              // key={showProductModal.id}
              product={showProductModal}
              onClose={handleCloseProductModal}
            />
        </ModalOverlay>
      )}
    </div>
  )
};


const router = createBrowserRouter(
  createRoutesFromElements(
      <Route>
        <Route path="/" element={<Layout />}>
        {/* ================= Header Navlink =========== */}
        <Route index element={<Home />}></Route>

        <Route path="/products/:id/:slug" element={<ProductDetail />}></Route>
        </Route>
      </Route>

    // <Route>
    //   <Route path="/" element={<Layout />}>
    //     <Route index element={<Home />}></Route>

    //     {/* Product Detail Page (when viewed as a full page) */}
    //     {/* ProductDetailLayout can contain additional components specific to the product page view */}
    //     <Route path="/products/:id/:slug" element={<ProductDetailLayout />}>
    //       {/* This renders ProductDetail component normally as a page */}
    //       <Route index element={<ProductDetail />} />
    //     </Route>
    //     {/* You can add other routes here */}
    //   </Route>
    // </Route>
  )
);


function App() {
  return (
    <>
      <Toaster position='bottom-center' />
      <div className="font-bodyFont">
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;