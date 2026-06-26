import { Link } from "react-router-dom";

function ProductCard({
  product,
  addToCart,
}) {
  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p className="price">
        ₹{Math.round(product.price * 85)}
      </p>

      <div className="btn-group">
        <Link
          to={`/product/${product.id}`}
        >
          <button>
            View Details
          </button>
        </Link>

        <button
          onClick={() =>
            addToCart(product)
          }
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;