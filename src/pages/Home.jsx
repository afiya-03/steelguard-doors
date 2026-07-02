import Header from "../components/Layout/Header";

import Hero from "../components/Home/Hero";
import Stats from "../components/Home/Stats";
import AboutSection from "../components/Home/AboutSection";
import Categories from "../components/Home/Categories";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import FeaturedProducts from "../components/Home/FeaturedProducts";
import Projects from "../components/Home/Projects";
import Gallery from "../components/Home/Gallery";
import Process from "../components/Home/Process";
import GalleryPreview from "../components/Home/GalleryPreview";
import Testimonials from "../components/Home/Testimonials";
import FAQ from "../components/Home/FAQ";
import Contact from "../components/Home/Contact";
import CTA from "../components/Home/CTA";

import Footer from "../components/Layout/Footer";

import WhatsApp from "../components/Common/WhatsApp";



function Home() {


  return (


    <>


      <Header />


      <main>


        <Hero />


        <Stats />


        <AboutSection />


        <Categories />


        <WhyChooseUs />


        <FeaturedProducts />


        <Projects />


        <Gallery />


        <Process />


        <GalleryPreview />


        <Testimonials />


        <FAQ />


        <Contact />


        <CTA />


      </main>




      <Footer />


      <WhatsApp />


    </>


  );


}


export default Home;