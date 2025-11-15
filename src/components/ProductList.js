import React from "react";

export default function ProductList({ products, addToCart }) {
  return (
    <div className="list">
      <h2>Produtos</h2>
      {products.length === 0 && <p>Nenhum produto cadastrado.</p>}
      {products.map((p) => (
        <div key={p.id} className="item">
          <div>
            <strong>{p.name}</strong>
            <p>R$ {p.price.toFixed(2)}</p>
          </div>
          <button onClick={() => addToCart(p.id)}>Comprar</button>
        </div>
      ))}
    </div>
  );
}
