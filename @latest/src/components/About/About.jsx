import React from "react";
import { useLocation } from "react-router-dom";
import style from "./About.module.css";

export default function About() {
  const location = useLocation();
  const product = location.state?.product;

  if (!product) {
    return <p>No product selected.</p>;
  }

  return (
    <div className={style.aboutContainer}>
      <h2>{product.name}</h2>
      <img src={product.img} alt={product.name} className={style.aboutImage} />
      <p>Price: {product.price}</p>
      <p>
        Here you can add more details about the product, description, sizes,
        colors, etc.
      </p>
    </div>
  );
}
