
import {
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="fashion-footer">

      <div className="footer-main container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            MAISON FORM<span>.</span>
          </Link>

          <p>
            Thoughtfully selected pieces for the modern wardrobe.
            Discover timeless essentials designed for everyday living.
          </p>

          <span className="footer-location">
            <MapPin size={15} />
            Online fashion destination · Nigeria
          </span>
        </div>

        <div className="footer-column">
          <h3>SHOP</h3>
          <Link to="/new-arrivals">New Arrivals</Link>
          <Link to="/women">Women</Link>
          <Link to="/men">Men</Link>
          <Link to="/accessories">Accessories</Link>
        </div>

        <div className="footer-column">
          <h3>ABOUT</h3>
          <Link to="/our-story">Our Story</Link>
          <Link to="/our-story#our-values">Our Philosophy</Link>
          <Link to="/new-arrivals">Collections</Link>
        </div>

        <div className="footer-column">
          <h3>CUSTOMER CARE</h3>
          <a href="mailto:hello@maisonform.example">
            Contact Us
          </a>
          <a href="#shipping">Shipping Information</a>
          <a href="#returns">Returns & Exchanges</a>
          <a href="#faq">FAQs</a>
        </div>

        <div className="footer-newsletter">
          <h3>THE MAISON FORM EDIT.</h3>
          <p>
            Get inspired by our latest collections,
            styling ideas and new arrivals.
          </p>

          <a
            href="mailto:hello@maisonform.example?subject=Join%20the%20MAISON%20FORM%20mailing%20list"
            className="footer-newsletter-link"
          >
            <Mail size={17} />
            Join our mailing list
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">

          <p>
            © {new Date().getFullYear()} MAISON FORM.
            All rights reserved.
          </p>

          <p>DESIGNED WITH PURPOSE. WORN WITH CONFIDENCE.</p>

          <Link to="/" className="footer-back-top">
            BACK TO TOP ↑
          </Link>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
