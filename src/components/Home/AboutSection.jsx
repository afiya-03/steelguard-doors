import "./AboutSection.css";

import aboutImage from "../../assets/webp/about.webp";

import ScrollReveal from "../../animations/ScrollReveal";

import Image from "../Common/Image";


function AboutSection() {


  return (


    <ScrollReveal>


      <section className="about-section">


        <div className="about-container">



          {/* IMAGE */}


          <div className="about-image">


            <Image

              src={aboutImage}

              alt="SteelGuard Doors premium steel door manufacturing company and modern security door designs"

            />


          </div>





          {/* CONTENT */}


          <div className="about-content">



            <span className="about-tag">

              About SteelGuard

            </span>





            <h2>

              Building Strong Doors.

              <br />

              Creating Safer Spaces.

            </h2>





            <p>

              SteelGuard Doors is a premium steel door

              manufacturer providing modern,

              secure and stylish doors for homes,

              villas and commercial spaces.

            </p>





            <p>

              With advanced manufacturing technology

              and quality materials, we create doors

              that combine security, durability and

              luxury design.

            </p>







            <div className="about-box">


              <h3>

                Our Mission

              </h3>



              <p>

                To deliver high quality steel doors

                that protect families and enhance

                modern architecture.

              </p>


            </div>








            <div className="about-box">


              <h3>

                Our Vision

              </h3>



              <p>

                To become a trusted premium steel door

                brand known for innovation and quality.

              </p>


            </div>




          </div>




        </div>









        {/* VALUES */}




        <div className="values">


          <h2>

            Core Values

          </h2>





          <div className="value-grid">





            <div>


              <h3>

                Quality

              </h3>



              <p>

                Premium materials and perfect finishing.

              </p>


            </div>







            <div>


              <h3>

                Trust

              </h3>



              <p>

                Reliable service and customer satisfaction.

              </p>


            </div>







            <div>


              <h3>

                Innovation

              </h3>



              <p>

                Modern designs with advanced technology.

              </p>


            </div>





          </div>




        </div>









        {/* ACHIEVEMENTS */}




        <div className="achievement">


          <h2>

            Our Achievements

          </h2>





          <div className="counter-grid">





            <div>


              <h3>

                15+

              </h3>



              <p>

                Years Experience

              </p>


            </div>







            <div>


              <h3>

                5000+

              </h3>



              <p>

                Happy Customers

              </p>


            </div>







            <div>


              <h3>

                350+

              </h3>



              <p>

                Projects Completed

              </p>


            </div>







            <div>


              <h3>

                100%

              </h3>



              <p>

                Quality Assurance

              </p>


            </div>





          </div>




        </div>





      </section>



    </ScrollReveal>


  );

}



export default AboutSection;