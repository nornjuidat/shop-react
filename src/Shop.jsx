import React from "react";

export default function Shop({ products, cart, setCart }) {
  
  const addToCart = (p) => {
    const found = cart.find((i) => i.id === p.id);

    if (found) {
      setCart(
        cart.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
      );
    } else {
      setCart([...cart, { ...p, qty: 1 }]);
    }
  };

  return (
    <div>
      <h1 className="pageTitle">מוצרי החנות</h1>

      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.img} alt={p.title} />

            <h3>{p.title}</h3>
            <div className="muted">{p.desc}</div>

            <div className="row">
              <div className="price">{p.price} ₪</div>
              <button className="btn" onClick={() => addToCart(p)}>
                הוסף לעגלה
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
