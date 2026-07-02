import AppRoutes from "./routes/AppRoutes";

import Loader from "./components/Common/Loader";

import SEO from "./components/Common/SEO";

import { useState, useEffect } from "react";


function App(){


  const [loading,setLoading] = useState(true);



  useEffect(()=>{


    const timer = setTimeout(()=>{


      setLoading(false);


    },2000);



    return ()=>clearTimeout(timer);


  },[]);



  if(loading){


    return <Loader />;


  }



  return (

    <>

      <SEO />

      <AppRoutes />

    </>

  );


}


export default App;