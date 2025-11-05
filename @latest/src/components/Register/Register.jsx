import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import style from "./Register.module.css"; // نفس الـ CSS زي Child

export default function Register() {
  const location = useLocation();
  const product = location.state?.product;

  const [mainImage, setMainImage] = useState(product?.imgs[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  if (!product) return <p>No product selected!</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hello, I want to order ${product.name}. Name: ${name}, Phone: ${phone}`;
    const phoneNumber = "201006790792"; // الرقم بصيغة دولية بدون صفر أولي
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <div className={style.childContainer}>
      <div className={style.productWrapper}>
        {/* الصورة الكبيرة */}
        <div className={style.mainImageWrapper}>
          <img
            src={mainImage}
            alt={product.name}
            className={style.mainImage}
          />
          <div className={style.thumbsWrapper}>
            {product.imgs.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.name} thumb ${idx + 1}`}
                className={style.thumbImage}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* الفورم */}
        <div className={style.formWrapper}>
          <h2>{product.name}</h2>
          <p>Price: {product.price}</p>
          <form className={style.form} onSubmit={handleSubmit}>
            <label>
              Name:
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label>
              Phone:
              <input
                type="text"
                placeholder="Your phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>
            <button type="submit">Send to WhatsApp</button>
          </form>
        </div>
      </div>
    </div>
  );
}
