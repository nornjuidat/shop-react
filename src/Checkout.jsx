import React, { useState } from "react";

export default function Checkout({ cart }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const [address, setAddress] = useState("");
  const [customerId, setCustomerId] = useState("");

  const buy = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    if (!address.trim() || !customerId.trim()) {
      alert("Please enter Address and CustomerId");
      return;
    }

    const orderId = Date.now(); // יוצר מספר הזמנה כמו בתמונה

    const productsText = cart
      .map((p) => `${p.title}(${p.qty})`)
      .join(", ");

    const msg =
      `OrderID: ${orderId}    Address: ${address}    CustomerId: ${customerId}\n` +
      `Products: ${productsText}    Total: ${total}`;

    alert(msg);
  };

  return (
    <div>
      <h1 className="pageTitle">Checkout</h1>

      <div className="panel" style={{ marginBottom: 12 }}>
        <b>Total: {total} ₪</b>
      </div>

      <div className="form">
        <input
          className="input"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          className="input"
          placeholder="CustomerId"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        />

        <button className="btn" onClick={buy}>
          Buy
        </button>
      </div>
    </div>
  );
}
