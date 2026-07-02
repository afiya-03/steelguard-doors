import "./FeaturedProducts.css";

import products from "../../data/products";
import { motion } from "framer-motion";
import Image from "../Common/Image";

function FeaturedProducts() {

  return (

    <section className="products-section">

      <div className="section-title">

        <h2>
          Featured Products
        </h2>

        <p>
          Premium Steel Doors Collection
        </p>

      </div>

      <div className="products-grid">

        {

          products.map((product) => (

            <motion.div

              className="product-card"

              key={product.id}

              whileHover={{

                scale: 1.05,

                y: -10

              }}

              transition={{

                duration: 0.3

              }}

            >

              <Image

                src={product.image}

                alt={`${product.name} premium steel door SteelGuard Doors`}

                className="product-image"

              />

              <div className="product-content">

                <h3>

                  {product.name}

                </h3>

                <p>

                  {product.description}

                </p>

                <ul>

                  {

                    product.features.map((feature, index) => (

                      <li key={index}>

                        ✓ {feature}

                      </li>

                    ))

                  }

                </ul>

                <div className="rating">

                  ⭐ {product.rating}

                </div>

                <button className="product-btn">

                  View Details

                </button>

              </div>

            </motion.div>

          ))

        }

      </div>

    </section>

  );

}

export default FeaturedProducts;