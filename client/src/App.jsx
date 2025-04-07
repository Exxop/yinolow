import {RouterProvider, createBrowserRouter, createRoutesFromElements, Outlet, Route, ScrollRestoration } from 'react-router-dom'
import Navbar from "./componenets/Navbar";
import Footer from "./componenets/Footer"
import Home from './pages/Home';


const Layout = () => {
  return (
    <div>
      <Navbar />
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
