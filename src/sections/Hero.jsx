
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="fashion-hero" id="home">
      <div className="fashion-hero-container">

        <div className="fashion-hero-content">
          <span className="fashion-eyebrow">
            THE SPRING / SUMMER EDIT — 2026
          </span>

          <h1>
            Style is<br />
            <span>an attitude.</span>
          </h1>

          <p>
            Thoughtfully selected pieces for the modern wardrobe.
            Discover timeless essentials designed to make
            everyday dressing feel extraordinary.
          </p>

          <div className="fashion-hero-actions">
            <a href="#new-arrivals" className="fashion-primary-btn">
              Explore Collection <ArrowUpRight size={17} />
            </a>

            <a href="#women" className="fashion-secondary-btn">
              Discover Women <ArrowRight size={16} />
            </a>
          </div>

          <div className="fashion-hero-note">
            <span></span>
            ELEVATE YOUR EVERYDAY
          </div>
        </div>

        <div className="fashion-hero-visual">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&q=90"
            alt="Elegant contemporary fashion editorial"
          />

          <div className="fashion-image-caption">
            <div>
              <span>THE NEW COLLECTION</span>
              <h3>Effortless elegance.</h3>
            </div>

            <a href="#new-arrivals" aria-label="Shop new collection">
              <ArrowUpRight size={22} />
            </a>
          </div>

          <div className="fashion-image-index">
            01 / 04
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
