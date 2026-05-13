
"use client";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <section className="footer">
        <div className="footer-row">
            <div className="footer-col">
                <h4>Info</h4>
                <ul className="links">
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Terms & Conditions</a></li>
                    <li><a href="#">Contact Us</a></li>
                    <li><a href="#">FAQs</a></li>
                </ul>
            </div>

            <div className="footer-col">
                <h4>Explore</h4>
                <ul className="links">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Shop</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Offers</a></li>
                    <li><a href="#">New Arrivals</a></li>
                </ul>

            </div>

            <div className="footer-col">
                <h4>Contact Us</h4>
                <ul className="links">
                    <li><a href="#">Email: info@example.com</a></li>
                    <li><a href="#">Phone: +1 234 567 890</a></li>
                    <li><a href="#">Address: 123 Main St, City, Country</a></li>
                    <li><a href="#">Facebook: fb.com/example</a></li>
                    <li><a href="#">Twitter: @example</a></li>
                    <li><a href="#">Instagram: @example</a></li>
                </ul>
            </div>

            <div className="footer-col">
                <h4>Subscribe</h4>
                <p>Get the latest updates and offers.</p>
                <form action="#">
                    <input type="text" placeholder="Enter your email" required />
                    <button type="submit">Subscribe</button>

                </form>

                <div className="icons">
                    <FaFacebook />
                    <FaTwitter />
                    <FaInstagram />
                </div>
            </div>
        </div>

    </section>
  )
}

export default Footer
