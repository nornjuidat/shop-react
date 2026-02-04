import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Admin({ products, setProducts }) {
  const navigate = useNavigate();

  // מצב: add / edit
  const [mode, setMode] = useState("add");

  // אינפוט בצד שמאל (ליד כפתור עריכה)
  const [leftEditCode, setLeftEditCode] = useState("");

  // חיפוש בדף עריכה (לפני הטופס)
  const [searchCode, setSearchCode] = useState("");

  // הטופס עצמו
  const [p, setP] = useState({
    id: "",
    title: "",
    desc: "",
    price: "",
    img: "",
  });

  const clearForm = () => {
    setP({ id: "", title: "", desc: "", price: "", img: "" });
  };

  // טעינת מוצר לטופס לפי קוד
  const loadProductByCode = (code) => {
    const product = products.find((x) => x.id === code);

    if (!product) {
      alert("לא נמצא מוצר עם הקוד הזה");
      return false;
    }

    setP({
      id: product.id,
      title: product.title,
      desc: product.desc,
      price: String(product.price),
      img: product.img,
    });

    return true;
  };

  // מעבר להוספה
  const goAdd = () => {
    setMode("add");
    clearForm();
    setLeftEditCode("");
    setSearchCode("");
  };

  // מעבר לעריכה (עם אפשרות קוד מהצד השמאלי)
  const goEdit = () => {
    setMode("edit");
    clearForm();

    // אם הכניסו קוד בצד שמאל → נטען ישר
    if (leftEditCode.trim() !== "") {
      const ok = loadProductByCode(leftEditCode.trim());
      if (ok) setSearchCode(leftEditCode.trim());
    }
  };

  // הוספת מוצר
  const addProduct = () => {
    if (!p.id || !p.title || !p.desc || !p.price || !p.img) {
      alert("חסר מידע, תמלא את כל השדות");
      return;
    }

    const exists = products.find((x) => x.id === p.id);
    if (exists) {
      alert("קיים כבר מוצר עם אותו קוד");
      return;
    }

    const newProduct = {
      id: p.id.trim(),
      title: p.title.trim(),
      desc: p.desc.trim(),
      price: Number(p.price),
      img: p.img.trim(),
    };

    setProducts([...products, newProduct]);
    alert("מוצר נוסף בהצלחה!");

    // ניתוב אוטומטי לחנות
    navigate("/");
  };

  // עדכון מוצר
  const updateProduct = () => {
    if (!p.id || !p.title || !p.desc || !p.price || !p.img) {
      alert("חסר מידע, תמלא את כל השדות");
      return;
    }

    const exists = products.find((x) => x.id === p.id);
    if (!exists) {
      alert("לא ניתן לעדכן כי המוצר לא קיים");
      return;
    }

    const updated = {
      id: p.id.trim(),
      title: p.title.trim(),
      desc: p.desc.trim(),
      price: Number(p.price),
      img: p.img.trim(),
    };

    setProducts(products.map((x) => (x.id === p.id ? updated : x)));
    alert("המוצר עודכן בהצלחה!");

    // ניתוב אוטומטי לחנות
    navigate("/");
  };

  // חיפוש בדף עריכה
  const searchProduct = () => {
    if (!searchCode.trim()) {
      alert("תכניס קוד מוצר לחיפוש");
      return;
    }
    loadProductByCode(searchCode.trim());
  };

  return (
    <div>
      <h1 className="pageTitle">מנהל</h1>

      <div className="adminLayout">
        {/* ===== צד שמאל ===== */}
        <div className="sidebar">
          <h3>תפריט</h3>

          <button className="btn" onClick={goAdd}>
            הוספת מוצר חדש
          </button>

          <div style={{ marginTop: 14 }}>
            <input
              className="input"
              placeholder="קוד מוצר לעריכה"
              value={leftEditCode}
              onChange={(e) => setLeftEditCode(e.target.value)}
            />

            <button
              className="btn btn-outline"
              style={{ marginTop: 10, width: "100%" }}
              onClick={goEdit}
            >
              עריכת מוצר
            </button>
          </div>
        </div>

        {/* ===== צד ימין ===== */}
        <div className="panel">
          {mode === "add" ? (
            <>
              <h3 style={{ marginTop: 0 }}>הוספת מוצר חדש</h3>

              <div className="form">
                <input
                  className="input"
                  placeholder="קוד מוצר"
                  value={p.id}
                  onChange={(e) => setP({ ...p, id: e.target.value })}
                />

                <input
                  className="input"
                  placeholder="שם מוצר"
                  value={p.title}
                  onChange={(e) => setP({ ...p, title: e.target.value })}
                />

                <input
                  className="input"
                  placeholder="תיאור מוצר"
                  value={p.desc}
                  onChange={(e) => setP({ ...p, desc: e.target.value })}
                />

                <input
                  className="input"
                  placeholder="מחיר"
                  type="number"
                  value={p.price}
                  onChange={(e) => setP({ ...p, price: e.target.value })}
                />

                <input
                  className="input"
                  placeholder="קישור לתמונה"
                  value={p.img}
                  onChange={(e) => setP({ ...p, img: e.target.value })}
                />

                <button className="btn" onClick={addProduct}>
                  הוסף מוצר
                </button>
              </div>
            </>
          ) : (
            <>
              <h3 style={{ marginTop: 0 }}>עריכת מוצר</h3>

              {/* תיבת חיפוש לפני הטופס */}
              <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                <input
                  className="input"
                  placeholder="הכנס קוד מוצר לחיפוש"
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button className="btn" onClick={searchProduct}>
                  חפש
                </button>
              </div>

              <div className="form">
                <input
                  className="input"
                  placeholder="קוד מוצר (לא מומלץ לשנות)"
                  value={p.id}
                  onChange={(e) => setP({ ...p, id: e.target.value })}
                />

                <input
                  className="input"
                  placeholder="שם מוצר"
                  value={p.title}
                  onChange={(e) => setP({ ...p, title: e.target.value })}
                />

                <input
                  className="input"
                  placeholder="תיאור מוצר"
                  value={p.desc}
                  onChange={(e) => setP({ ...p, desc: e.target.value })}
                />

                <input
                  className="input"
                  placeholder="מחיר"
                  type="number"
                  value={p.price}
                  onChange={(e) => setP({ ...p, price: e.target.value })}
                />

                <input
                  className="input"
                  placeholder="קישור לתמונה"
                  value={p.img}
                  onChange={(e) => setP({ ...p, img: e.target.value })}
                />

                <button className="btn" onClick={updateProduct}>
                  עדכן מוצר
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
