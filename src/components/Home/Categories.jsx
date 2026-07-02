import "./Categories.css";

import categories from "../../data/categories";
import Image from "../Common/Image";

function Categories() {

  return (

    <section className="categories-section">

      <div className="category-title">

        <span>
          Our Categories
        </span>

        <h2>
          Choose Your Perfect Steel Door
        </h2>

        <p>
          Premium doors designed for every space.
        </p>

      </div>

      <div className="categories-grid">

        {

          categories.map((item) => (

            <div

              className="category-card"

              key={item.id}

            >

              <Image

                src={item.image}

                alt={`${item.name} steel door category SteelGuard Doors`}

              />

              <div className="category-overlay">

                <h3>

                  {item.name}

                </h3>

                <button>

                  View Collection

                </button>

              </div>

            </div>

          ))

        }

      </div>

    </section>

  );

}

export default Categories;