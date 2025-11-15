import React, { useState, useEffect } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addProduct(product) {
    setProducts([...products, { ...product, id: Date.now() }]);
  }

  function addToCart(id) {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    const exists = cart.find((item) => item.id === id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function changeQty(id, newQty) {
    if (newQty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(cart.map((item) => (item.id === id ? { ...item, qty: newQty } : item)));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <div className="container">
      <h1>Sistema de Vendas</h1>
      <div className="grid">
        <div className="left">
          <ProductForm addProduct={addProduct} />
          <ProductList products={products} addToCart={addToCart} />
        </div>
        <div className="right">
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            changeQty={changeQty}
            clearCart={clearCart}
          />
        </div>
      </div>
    </div>
  );
}
