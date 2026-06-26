import CartItem from "../components/CartItem";

function CartPage({ cart, setCart }) {
  const removeFromCart = (id) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * 85,
    0
  );

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <h2>
        Total Amount: ₹
        {Math.round(total)}
      </h2>

      {cart.length === 0 ? (
        <h2>Your Cart is Empty</h2>
      ) : (
        cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            removeFromCart={
              removeFromCart
            }
          />
        ))
      )}
    </div>
  );
}

export default CartPage;