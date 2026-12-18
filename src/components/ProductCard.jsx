
import { useState } from "react";
import { Heart, ArrowUpRight, ShoppingBag } from "lucide-react";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    onAddToCart?.(product);
    setAdded(true);

    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <article className="product-card">

      <div className="product-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />

        <span className="product-badge">{product.badge}</span>

        <button
          className={`product-favourite ${liked ? "liked" : ""}`}
          onClick={() => setLiked(!liked)}
          aria-label={liked ? "Remove from favourites" : "Add to favourites"}
          aria-pressed={liked}
        >
          <Heart size={19} fill={liked ? "currentColor" : "none"} />
        </button>

        <button
          className="product-add-btn"
          onClick={handleAdd}
          type="button"
        >
          <ShoppingBag size={16} />
          {added ? "Added!" : "Add to Bag"}
        </button>
      </div>

      <div className="product-information">
        <span className="product-category">{product.category} · {product.type}</span>

        <h3>{product.name}</h3>

        <div className="product-card-bottom">
          <span className="product-price">
            ₦{product.price.toLocaleString("en-NG")}
          </span>

          <a
            href="#new-arrivals"
            className="product-view-link"
            aria-label={`View ${product.name}`}
          >
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

    </article>
  );
}

export default ProductCard;
