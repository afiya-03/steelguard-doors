import "./Testimonials.css";

import testimonials from "../../data/testimonials";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import Image from "../Common/Image";

function Testimonials() {

  return (

    <section className="testimonial-section">

      <div className="testimonial-title">

        <span>
          Customer Reviews
        </span>

        <h2>
          What Our Customers Say
        </h2>

        <p>
          Trusted by homeowners and businesses.
        </p>

      </div>

      <Swiper

        modules={[Autoplay]}

        spaceBetween={30}

        slidesPerView={3}

        autoplay={{
          delay: 3000
        }}

        loop={true}

        breakpoints={{

          0: {
            slidesPerView: 1
          },

          768: {
            slidesPerView: 2
          },

          1024: {
            slidesPerView: 3
          }

        }}

      >

        {

          testimonials.map((item) => (

            <SwiperSlide key={item.id}>

              <div className="testimonial-card">

                <Image

                  src={item.image}

                  alt={`${item.name} customer review SteelGuard Doors`}

                />

                <h3>
                  {item.name}
                </h3>

                <span>
                  {item.role}
                </span>

                <p>
                  {item.review}
                </p>

                <div className="rating">
                  {item.rating}
                </div>

                <a

                  href={item.video}

                  target="_blank"

                  rel="noopener noreferrer"

                  className="video-btn"

                >
                  ▶ Video Review
                </a>

              </div>

            </SwiperSlide>

          ))

        }

      </Swiper>

    </section>

  );

}

export default Testimonials;