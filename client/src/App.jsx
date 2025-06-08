import { 
  RouterProvider, 
  createBrowserRouter, 
  createRoutesFromElements, 
  Outlet, 
  Route, 
  ScrollRestoration,
  useLocation, 
  useNavigate} from 'react-router-dom'
  import { Toaster } from 'react-hot-toast';
  
import Navbar from "./componenets/Navbar";
import Footer from "./componenets/Footer"
import Home from './pages/Home';
import FooterLogo from './componenets/FooterLogo';
import { useRef, useState } from 'react';
import ProductDetail from './pages/ProductDetail';
import Hero from './componenets/Hero';
import 'lazysizes';
import 'lazysizes/plugins/attrchange/ls.attrchange'; // Optional, watches for attribute changes
import SearchModalOverlay from './componenets/designLayouts/SearchModalOverlay';
import SearchProducts from './componenets/SearchProducts';
import ModalOverlay from './componenets/designLayouts/ModalOverlay';


const Layout = () => {
  const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const location = useLocation(); // Get the current location object
    const [showSearchModal, setShowSearchModal] = useState(false);
    const [showProductModal, setShowProductModal] = useState(null);

    const handleOpenSearchModal = () => setShowSearchModal(true);
    const handleCloseSearchModal = () => setShowSearchModal(false);
  
    const handleOpenModal = (product) => setShowProductModal(product);
    const handleCloseModal = () => setShowProductModal(null);

  return (
    <div>
      <Navbar onSearchClick={handleOpenSearchModal}/>
      {location.pathname == '/' && <Hero />}
      <ScrollRestoration />
      <Outlet context={{ showSearchModal, handleCloseSearchModal, handleOpenModal, handleCloseModal }} />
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
        <ModalOverlay onClose={handleCloseModal}>
            <ProductDetail product={showProductModal}/>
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
  )
);


function App() {
  return (
    <>
    <Toaster position='bottom-center'/>
    
      <div className="font-bodyFont">
        <RouterProvider router={router} />
    </div>
    </>
    
  )
};

export default App;
