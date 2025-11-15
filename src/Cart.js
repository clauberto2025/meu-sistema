import React from "react";

export default function Cart({ cart, removeFromCart, changeQty }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart">
      <h2>Carrinho</h2>

      {cart.length === 0 ? (
        <p>Carrinho vazio</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div>
                <strong>{item.name}</strong>
                <div>R$ {item.price.toFixed(2)} cada</div>
              </div>

              <div className="cart-controls">
                <input
                  type="number"
                  value={item.qty}
                  onChange={(e) => changeQty(item.id, Number(e.target.value))}
                  min="1"
                />
                <div>Subtotal: R$ {(item.price * item.qty).toFixed(2)}</div>
                <button onClick={() => removeFromCart(item.id)}>Remover</button>
              </div>
            </div>
          ))}

          <h3>Total: R$ {total.toFixed(2)}</h3>

          {/* Botão para limpar todo o carrinho */}
          <button className="clear-cart" onClick={() => changeQty(null, 0)}>
            Limpar Carrinho
          </button>
        </>
      )}
    </div>
  );
}
