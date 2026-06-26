import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails({
  cart,
  setCart,
}) {
  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetch(
      `https://fakestoreapi.com/products/${id}`
    )
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [id]);

  const addToCart = () => {
    setCart([...cart, product]);
  };

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="details">
      <img
        src={product.image}
        alt={product.title}
      />

      <div className="details-content">
        <h1>{product.title}</h1>

        <h2>
          ₹
          {Math.round(
            product.price * 85
          )}
        </h2>

        <p>
          {product.description}
        </p>

        <button
          onClick={addToCart}
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;