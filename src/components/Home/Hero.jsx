import "./Hero.css";

import company from "../../data/company";

import { motion } from "framer-motion";

import { useEffect } from "react";

import { heroAnimation } from "../../animations/gsap";


function Hero() {


  useEffect(() => {

    heroAnimation();

  }, []);



  return (


    <section className="hero">



      <motion.video


        className="hero-video"


        aria-label="Premium steel security door video by SteelGuard Doors"


        autoPlay


        muted


        loop


        playsInline


        preload="metadata"


        poster="/images/hero-poster.webp"



        animate={{


          scale: 1.1


        }}



        transition={{


          duration: 10,


          repeat: Infinity,


          repeatType: "reverse"


        }}



      >



        <source

          src="/videos/door-video.webm"

          type="video/webm"

        />




        <source

          src="/videos/door-video.mp4"

          type="video/mp4"

        />




        Your browser does not support the premium steel door video.



      </motion.video>





      <div

        className="overlay"

        aria-hidden="true"

      ></div>





      <div className="hero-content">





        <span className="badge">


          Premium Steel Door Manufacturer


        </span>






        <h1>


          {company.name}


          <br />


          Luxury Security Doors


        </h1>






        <p>


          Premium steel doors for modern homes,


          villas and commercial spaces.


          <br />


          📍 {company.location}


        </p>






        <div className="buttons">





          <a href={`tel:${company.phone}`}>

            Call Now

          </a>






          <a href={`mailto:${company.email}`}>

            Email Us

          </a>





        </div>





      </div>





    </section>


  );

}


export default Hero;