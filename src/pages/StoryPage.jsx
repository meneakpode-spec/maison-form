
import { ArrowUpRight } from "lucide-react";
import "./Pages.css";

function StoryPage() {
  return (
    <main className="story-page">

      <section className="story-hero">
        <div className="story-hero-content">
          <span className="section-label">THE MAISON FORM PHILOSOPHY</span>

          <h1>
            Less, but <span>better.</span>
          </h1>

          <p>
            We believe great style isn't about having more.
            It's about choosing pieces that feel right, last longer
            and make everyday dressing effortless.
          </p>

          <a href="#our-values" className="story-link">
            Discover our philosophy <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="story-hero-image">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1100&q=85"
            alt="Carefully styled contemporary fashion collection"
          />
        </div>
      </section>

      <section className="story-intro section-padding">
        <div className="container">
          <span className="section-label">OUR STORY</span>

          <h2>
            A wardrobe should reflect who you are,
            not just what is trending.
          </h2>

          <p>
            MAISON FORM is a fictional contemporary fashion label
            built around thoughtful styling, versatile essentials
            and a considered approach to personal style.
            We bring together modern silhouettes and timeless
            inspiration to create a wardrobe that works beyond
            a single season.
          </p>
        </div>
      </section>

      <section className="values-section section-padding" id="our-values">
        <div className="container">
          <span className="section-label">WHAT WE BELIEVE</span>

          <div className="values-grid">
            <article>
              <span>01</span>
              <h3>Timeless design</h3>
              <p>Pieces selected to remain relevant beyond seasonal trends.</p>
            </article>

            <article>
              <span>02</span>
              <h3>Thoughtful choices</h3>
              <p>A considered collection with versatility at its centre.</p>
            </article>

            <article>
              <span>03</span>
              <h3>Everyday confidence</h3>
              <p>Style that feels natural, comfortable and distinctly yours.</p>
            </article>
          </div>
        </div>
      </section>

    </main>
  );
}

export default StoryPage;
