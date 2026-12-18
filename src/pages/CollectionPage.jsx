
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "./Pages.css";

function CollectionPage({ collection, title, description, eyebrow }) {
  const filteredProducts =
    collection === "new-arrivals"
      ? products.filter((product) => product.badge === "NEW ARRIVAL")
      : products.filter(
          (product) =>
            product.category.toLowerCase() === collection.toLowerCase()
        );

  return (
    <main className="collection-page">
      <div className="container">

        <div className="collection-heading">
          <span className="section-label">{eyebrow}</span>

          <h1 className="section-title">{title}</h1>

          <p>{description}</p>

          <div className="collection-meta">
            <span>{filteredProducts.length} PRODUCTS</span>
            <span>MAISON FORM COLLECTION</span>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="collection-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="collection-empty">
            New pieces are coming soon. Stay tuned.
          </p>
        )}

      </div>
    </main>
  );
}

export default CollectionPage;
