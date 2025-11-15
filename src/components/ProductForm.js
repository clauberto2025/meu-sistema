import React, { useState } from "react";

export default function ProductForm({ addProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || price === "" || Number(price) <= 0) {
      alert("Informe nome e preço válidos!");
      return;
    }
    addProduct({ name: name.trim(), price: Number(price) });
    setName("");
    setPrice("");
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Adicionar Produto</h2>
      <input
        type="text"
        placeholder="Nome do produto"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Preço"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        step="0.01"
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}
