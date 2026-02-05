import { useState } from "react";
import ProductCard from "./components/ProductCard/ProductCard";
import Cart from "./components/Card/Card";
import tel from "./assets/images/t.jpeg"
import m from "./assets/images/m.jpeg"
import l from "./assets/images/l.jpeg"
import k from "./assets/images/k.jpeg"
import mouse from "./assets/images/m.jpg"


function App() {
  const products = [
    { id: 1, name: "Наушники", price: 25000, image: m },
    { id: 2, name: "Смартфон", price: 80000, image: tel },
    { id: 3, name: "Ноутбук", price: 55000, image: l },
    { id: 4, name: "Клавиатура", price: 3000, image: k},
    { id: 5, name: "Мышь", price: 1200, image: mouse },
  ];

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Интернет-магазин</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>

      <Cart cartItems={cartItems} />
    </div>
  );
}

export default App;