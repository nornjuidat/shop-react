import React from "react";
import { Link } from "react-router-dom";

export default function Cart({ cart, setCart }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const updateQty = (id, newQty) => {
    const qty = Math.max(1, Number(newQty) || 1);
    setCart(cart.map((c) => (c.id === id ? { ...c, qty } : c)));
  };

  const removeItem = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  return (
    <div>
      <h1 className="pageTitle">עגלת קניות</h1>

      {cart.length === 0 ? (
        <div className="panel">
          העגלה ריקה 😅 <br />
          <br />
          <Link className="btn btn-outline" to="/">
            חזרה לחנות
          </Link>
        </div>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th>תמונה</th>
                <th>תיאור</th>
                <th>מחיר</th>
                <th>כמות</th>
                <th>הסרה</th>
              </tr>
            </thead>

            <tbody>
              {cart.map((i) => (
                <tr key={i.id}>
                  <td>
                    <img src={i.img} alt={i.title} width="60" />
                  </td>
                  <td>
                    <b>{i.title}</b>
                    <div className="muted">{i.desc}</div>
                  </td>
                  <td>{i.price} ₪</td>
                  <td>
                    <input
                      className="qtyInput"
                      type="number"
                      min="1"
                      value={i.qty}
                      onChange={(e) => updateQty(i.id, e.target.value)}
                    />
                  </td>
                  <td>
                    <button
                      className="btn btn-danger"
                      onClick={() => removeItem(i.id)}
                    >
                      X
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="totalBox">
            <b>סה״כ לתשלום: {total} ₪</b>
            <Link className="btn" to="/checkout">
              מעבר לקופה
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
