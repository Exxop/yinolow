import { 
  RouterProvider, 
  createBrowserRouter, 
  createRoutesFromElements, 
  Outlet, 
  Route, 
  ScrollRestoration,
  useLocation } from 'react-router-dom'
import Navbar from "./componenets/Navbar";
import Footer from "./componenets/Footer"
import Home from './pages/Home';
import FooterLogo from './componenets/FooterLogo';
import { useRef, useState } from 'react';
import ProductDetail from './pages/ProductDetail';
import Hero from './componenets/Hero';



const Layout = () => {
  const location = useLocation(); // Get the current location object
  // const footerRef = useRef(null);
  // const logoFooterRef = useRef(null);
  // const [isLogoVisible, setIsLogoVisible] = useState(true);

  // useState(() => {
  //   const handleScroll = () => {
  //     if (footerRef.current && logoFooterRef.current) {
  //       const footerTop = footerRef.current.offsetTop;
  //       const scrollY = window.scrollY + window.innerHeight;

  //       if (scrollY > footerTop + 90) {
  //         setIsLogoVisible(true);
  //       } else {
  //         setIsLogoVisible(false)
  //       }
  //     }
  //   };

  //   window.addEventListener('scroll', handleScroll);

  //   return () => {
  //     window.removeEventListener('scroll', handleScroll);
  //   }
  // }, []);

  return (
    <div>
      <Navbar />
      {location.pathname == '/' && <Hero />}
      <ScrollRestoration />
      <Outlet />
      <Footer />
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
    <div className="font-bodyFont">
      <RouterProvider router={router} />
    </div>
  )
};

export default App;
