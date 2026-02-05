function Cart({ cartItems }) {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ marginTop: "40px", padding: "15px", background: "#fff", borderRadius: "8px" }}>
      <h2>🛒 Корзина</h2>

      {cartItems.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>
                {item.name} — {item.price} сом
              </li>
            ))}
          </ul>
          <h3>Итого: {totalPrice} сом</h3>
        </>
      )}
    </div>
  );
}

export default Cart;