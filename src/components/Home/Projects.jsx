import "./Projects.css";

import projects from "../../data/projects";

import Image from "../Common/Image";


function Projects() {


  return (


    <section className="projects-section">



      <div className="projects-title">


        <span>

          Our Projects

        </span>





        <h2>

          Completed Steel Door Projects

        </h2>





        <p>

          Quality doors installed across different industries.

        </p>



      </div>







      <div className="projects-grid">





        {

          projects.map((project)=>(



            <div

              className="project-card"

              key={project.id}

            >





              <Image

                src={project.image}

                alt={`${project.title} steel door project SteelGuard Doors`}

              />







              <div className="project-overlay">



                <h3>

                  {project.title}

                </h3>





                <p>

                  {project.description}

                </p>





                <button type="button">

                  View Project

                </button>



              </div>





            </div>





          ))



        }





      </div>





    </section>


  );

}



export default Projects;