import { Routes, Route } from "react-router-dom";

import { lazy, Suspense } from "react";

import Loader from "../components/Common/Loader";



const Home = lazy(() => import("../pages/Home"));

const About = lazy(() => import("../pages/About"));

const Products = lazy(() => import("../pages/Products"));

const ProductDetails = lazy(() => import("../pages/ProductDetails"));

const Gallery = lazy(() => import("../pages/Gallery"));

const Projects = lazy(() => import("../pages/Projects"));

const Contact = lazy(() => import("../pages/Contact"));

const NotFound = lazy(() => import("../pages/NotFound"));




function AppRoutes() {


  return (


    <Suspense fallback={<Loader />}>


      <Routes>


        <Route 
          path="/" 
          element={<Home />} 
        />


        <Route 
          path="/about" 
          element={<About />} 
        />


        <Route 
          path="/products" 
          element={<Products />} 
        />


        <Route 
          path="/products/:id" 
          element={<ProductDetails />} 
        />


        <Route 
          path="/gallery" 
          element={<Gallery />} 
        />


        <Route 
          path="/projects" 
          element={<Projects />} 
        />


        <Route 
          path="/contact" 
          element={<Contact />} 
        />


        <Route 
          path="*" 
          element={<NotFound />} 
        />


      </Routes>


    </Suspense>


  );

}


export default AppRoutes;