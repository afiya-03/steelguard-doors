import { useState } from "react";

import "./Gallery.css";

import gallery from "../../data/gallery";

import Image from "../Common/Image";


function Gallery() {


  const [filter,setFilter] = useState("All");

  const [selected,setSelected] = useState(null);



  const categories = [

    "All",
    "Luxury",
    "Villa",
    "Apartment",
    "Commercial",
    "Security"

  ];





  const filtered =

    filter === "All"

      ? gallery

      : gallery.filter(
          (item)=>item.category === filter
        );







  return (



    <section className="gallery-section">






      <div className="gallery-title">



        <span>

          Our Gallery

        </span>





        <h2>

          Steel Door Projects Gallery

        </h2>



      </div>









      <div className="filters">





        {

          categories.map((cat)=>(



            <button


              key={cat}


              className={
                filter === cat
                ? "active"
                : ""
              }


              onClick={()=>setFilter(cat)}



            >


              {cat}



            </button>




          ))

        }





      </div>









      <div className="gallery-grid">





        {

          filtered.map((item)=>(




            <div


              className="gallery-item"


              key={item.id}


              onClick={()=>
                setSelected(item.image)
              }



            >





              <Image


                src={item.image}


                alt={`${item.category} steel door project gallery SteelGuard Doors`}



              />




            </div>




          ))



        }






      </div>









      {


        selected && (



          <div


            className="lightbox"


            onClick={()=>
              setSelected(null)
            }



          >





            <Image


              src={selected}


              alt="Selected SteelGuard Doors steel door project preview"



            />




          </div>



        )



      }







    </section>




  );

}



export default Gallery;