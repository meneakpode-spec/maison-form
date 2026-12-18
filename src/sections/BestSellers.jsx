
import { ArrowRight, Sparkles } from "lucide-react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "./BestSellers.css";

function BestSellers() {
  const bestProducts = products.filter(
    (product) =>
      product.badge === "BESTSELLER" ||
      product.badge === "POPULAR"
  );

  return (
    <section className="bestsellers-section section-padding" id="best-sellers">
      <div className="container">

        <div className="bestsellers-topline">
          <span className="section-label">
            <Sparkles size={14} /> THE COMMUNITY FAVOURITES
          </span>
          <span className="bestsellers-edition">MAISON FORM / EDIT 002</span>
        </div>

        <div className="products-heading">
          <div>
            <h2 className="section-title">
              The best of <span>the best.</span>
            </h2>
            <p>The pieces everyone's adding to their wardrobe.</p>
          </div>

          <a href="#new-arrivals" className="products-view-all">
            Shop new arrivals <ArrowRight size={17} />
          </a>
        </div>

        <div className="products-grid">
          {bestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default BestSellers;
