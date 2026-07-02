import "./GalleryPreview.css";

import gallery1 from "../../assets/images/gallery-1.jpg";
import gallery2 from "../../assets/images/gallery-2.jpg";
import gallery3 from "../../assets/images/gallery-3.jpg";
import gallery4 from "../../assets/images/gallery-4.jpg";
import gallery5 from "../../assets/images/gallery-5.jpg";
import gallery6 from "../../assets/images/gallery-6.jpg";

import Image from "../Common/Image";

function GalleryPreview() {

  const images = [
    gallery1,
    gallery2,
    gallery3,
    gallery4,
    gallery5,
    gallery6
  ];

  return (

    <section className="gallery-preview">

      <div className="gallery-container">

        <div className="gallery-heading">

          <span>
            Our Gallery
          </span>

          <h2>
            Premium Steel Door Projects
          </h2>

          <p>
            Explore our latest luxury steel door installations
            designed for modern homes and villas.
          </p>

        </div>

        <div className="gallery-grid">

          {images.map((image, index) => (

            <div
              className="gallery-card"
              key={index}
            >

              <Image
                src={image}
                alt={`Premium steel door project ${index + 1} SteelGuard Doors`}
              />

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}

export default GalleryPreview;