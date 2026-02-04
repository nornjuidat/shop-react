import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Shop from "./Shop.jsx";
import Cart from "./Cart.jsx";
import Checkout from "./Checkout.jsx";
import Admin from "./Admin.jsx";

export default function App() {
  const [cart, setCart] = useState([]);

  const [products, setProducts] = useState([
    {
      id: "0",
      title: " במבה",
      desc: "במבה טעים",
      price: 10,
      img: "https://cdn.cashcow.co.il/images/6fb442f6-6ff5-4968-b9c5-247774681822.jpg",
    },
    {
      id: "1",
      title: " קולה",
      desc: "קולה טעם החיים",
      price: 5,
      img: "https://tse4.mm.bing.net/th/id/OIP.B0WaETwQIbUhQgmN4DQVmgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: "2",
      title: "ציפס",
      desc: " חטיף ציפס",
      price: 7,
      img: "https://www.osem-nestle.co.il/sites/site.prod.osem-nestle.co.il/files/product_images_new/12565811_7290118422907_Enlarge.jpg",
    },
     {
      id: "3",
      title: "ענביים",
      desc: "ענביים טעמים",
      price: 8,
      img: "https://tse1.mm.bing.net/th/id/OIP.qOBqChy3n4DIgzwwXs38qAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    }, {
      id: "4",
      title: "דוריטוס",
      desc:  " דוריטוס שחור ",
      price: 8,
      img: "https://tse2.mm.bing.net/th/id/OIP.JpCZuagifu4R9f8s3GJaEQHaHa?w=678&h=678&rs=1&pid=ImgDetMain&o=7&rm=3",
    }, {
      id: "5",
      title: "קראנס",
      desc: "ציפס  קראנס ",
      price: 4,
      img: "https://tse1.mm.bing.net/th/id/OIP.rPRMttyVGqX-1T-wLnIK7QHaHa?w=678&h=678&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  ]);

  return (
    <BrowserRouter>
      <header className="header">
        <div className="header-inner">
          <div className="brand">🛒 React Shop</div>

          <nav className="nav">
            <Link to="/">חנות</Link>
            <Link to="/cart">עגלת קניות</Link>
            <Link to="/admin">מנהל</Link>
          </nav>
        </div>
      </header>

      <div className="container">
        <Routes>
          <Route
            path="/"
            element={<Shop products={products} cart={cart} setCart={setCart} />}
          />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
          <Route path="/checkout" element={<Checkout cart={cart} />} />
          <Route
            path="/admin"
            element={<Admin products={products} setProducts={setProducts} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
