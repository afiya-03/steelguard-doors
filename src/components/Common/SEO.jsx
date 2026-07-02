import { Helmet } from "react-helmet-async";


function SEO(){


  const schema = {

    "@context":"https://schema.org",

    "@type":"LocalBusiness",

    "name":"SteelGuard Doors",

    "image":"https://www.steelguarddoors.com/hero.jpg",

    "telephone":"+91 90106 00096",

    "email":"rayees.rehaman@gmail.com",


    "address":{

      "@type":"PostalAddress",

      "addressLocality":"Gachibowli",

      "addressRegion":"Hyderabad",

      "addressCountry":"India"

    },


    "description":
    "Premium steel door manufacturer for homes, villas and commercial buildings."

  };





  return(


    <Helmet>



      {/* Favicon */}

      <link

        rel="icon"

        href="/favicon.png"

      />







      <title>

        SteelGuard Doors | Premium Steel Door Manufacturer Hyderabad

      </title>






      <meta

        name="description"

        content="SteelGuard Doors provides premium steel doors, luxury doors, villa doors, security doors and commercial doors in Hyderabad."

      />







      <meta

        name="keywords"

        content="steel doors, luxury doors, security doors, villa doors, Hyderabad doors"

      />







      <meta

        name="author"

        content="SteelGuard Doors"

      />







      {/* Google Schema */}


      <script type="application/ld+json">

        {JSON.stringify(schema)}

      </script>








      {/* Open Graph */}



      <meta

        property="og:title"

        content="SteelGuard Doors - Premium Steel Door Manufacturer"

      />





      <meta

        property="og:description"

        content="Luxury steel doors designed for modern homes and commercial spaces."

      />





      <meta

        property="og:image"

        content="https://www.steelguarddoors.com/hero.jpg"

      />





      <meta

        property="og:type"

        content="website"

      />








      {/* Twitter */}



      <meta

        name="twitter:card"

        content="summary_large_image"

      />








      {/* Search Engine */}



      <meta

        name="robots"

        content="index, follow"

      />





    </Helmet>


  )


}



export default SEO;