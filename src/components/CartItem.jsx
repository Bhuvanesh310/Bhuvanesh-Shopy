function CartItem({
  item,
  removeFromCart,
}) {
  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.title}
      />

      <div className="cart-content">
        <h3>{item.title}</h3>

        <p>
          ₹
          {Math.round(
            item.price * 85
          )}
        </p>

        <button
          onClick={() =>
            removeFromCart(item.id)
          }
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;