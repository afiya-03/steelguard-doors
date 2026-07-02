import "./Footer.css";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp
} from "react-icons/fa";

function Footer() {

  return (

    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">

          <h2>
            SteelGuard Doors
          </h2>

          <p>
            Premium steel doors manufacturer providing luxury,
            security and modern designs for homes and commercial spaces.
          </p>

        </div>

        <div className="footer-box">

          <h3>
            Company
          </h3>

          <ul>

            <li>About Us</li>

            <li>Our Projects</li>

            <li>Manufacturing</li>

            <li>Contact</li>

          </ul>

        </div>

        <div className="footer-box">

          <h3>
            Products
          </h3>

          <ul>

            <li>Luxury Doors</li>

            <li>Villa Doors</li>

            <li>Security Doors</li>

            <li>Fire Rated Doors</li>

          </ul>

        </div>

        <div className="footer-box">

          <h3>
            Social Media
          </h3>

          <div className="social">

            <a
              href="#"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

            <a
              href="https://wa.me/919010600096"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>

          </div>

        </div>

        <div className="footer-box">

          <h3>
            Newsletter
          </h3>

          <p>
            Subscribe for latest updates.
          </p>

          <div className="newsletter">

            <input
              type="email"
              placeholder="Your Email"
              aria-label="Email Address"
            />

            <button type="button">

              Subscribe

            </button>

          </div>

        </div>

      </div>

      <div className="copyright">

        <p>

          © 2026 SteelGuard Doors. All Rights Reserved.

        </p>

      </div>

    </footer>

  );

}

export default Footer;