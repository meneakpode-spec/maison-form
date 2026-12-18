
import { ArrowRight } from "lucide-react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "./NewArrivals.css";

function NewArrivals() {
  const newProducts = products.filter(
    (product) => product.badge === "NEW ARRIVAL"
  );

  return (
    <section className="products-section section-padding" id="new-arrivals">
      <div className="container">

        <div className="products-heading">
          <div>
            <span className="section-label">JUST LANDED</span>
            <h2 className="section-title">
              New arrivals<span>.</span>
            </h2>
            <p>Fresh pieces. New perspectives. Endless possibilities.</p>
          </div>

          <a href="#categories" className="products-view-all">
            Explore collections <ArrowRight size={17} />
          </a>
        </div>

        <div className="products-grid">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default NewArrivals;
