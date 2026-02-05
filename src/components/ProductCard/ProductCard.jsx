function ProductCard({ product, onAddToCart }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        width: "160px",
        textAlign: "center",
        background: "#fff",
      }}
    >
      <img src={product.image} alt={product.name} width="100%" />
      <h3>{product.name}</h3>
      <p><b>{product.price} сом</b></p>
      <button onClick={() => onAddToCart(product)}>
        Добавить в корзину
      </button>
    </div>
  );
}

export default ProductCard;