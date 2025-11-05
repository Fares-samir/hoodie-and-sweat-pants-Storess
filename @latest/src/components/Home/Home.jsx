import React from "react";
import style from "./Home.module.css";
import { useNavigate } from "react-router-dom";

// استيراد الفيديو
import myVideo from "../../assets/video/Video.mp4";

// استيراد الصور (33 صورة)
import hoody1 from "../../assets/hoodies/hoody1.jpg";
import hoody2 from "../../assets/hoodies/hoody2.jpg";
import hoody3 from "../../assets/hoodies/hoody3.jpg";
import hoody4 from "../../assets/hoodies/hoody4.jpg";
import hoody5 from "../../assets/hoodies/hoody5.jpg";
import hoody6 from "../../assets/hoodies/hoody6.jpg";
import hoody7 from "../../assets/hoodies/hoody7.jpg";
import hoody8 from "../../assets/hoodies/hoody8.jpg";
import hoody9 from "../../assets/hoodies/hoody9.jpg";
import hoody10 from "../../assets/hoodies/hoody10.jpg";
import hoody11 from "../../assets/hoodies/hoody11.jpg";
import hoody12 from "../../assets/hoodies/hoody12.jpg";
import hoody13 from "../../assets/hoodies/hoody13.jpg";
import hoody14 from "../../assets/hoodies/hoody14.jpg";
import hoody15 from "../../assets/hoodies/hoody15.jpg";
import hoody16 from "../../assets/hoodies/hoody16.jpg";
import hoody17 from "../../assets/hoodies/hoody17.jpg";
import hoody18 from "../../assets/hoodies/hoody18.jpg";
import hoody19 from "../../assets/hoodies/hoody19.jpg";
import hoody20 from "../../assets/hoodies/hoody20.jpg";
import hoody21 from "../../assets/hoodies/hoody21.jpg";
import hoody22 from "../../assets/hoodies/hoody22.jpg";
import hoody23 from "../../assets/hoodies/hoody23.jpg";
import hoody24 from "../../assets/hoodies/hoody24.jpg";
import hoody25 from "../../assets/hoodies/hoody25.jpg";
import hoody26 from "../../assets/hoodies/hoody26.jpg";
import hoody27 from "../../assets/hoodies/hoody27.jpg";
import hoody28 from "../../assets/hoodies/hoody28.jpg";
import hoody29 from "../../assets/hoodies/hoody29.jpg";
import hoody30 from "../../assets/hoodies/hoody30.jpg";
import hoody31 from "../../assets/hoodies/hoody31.jpg";
import hoody32 from "../../assets/hoodies/hoody32.jpg";
import hoody33 from "../../assets/hoodies/hoody33.jpg";

// مصفوفة الهوديز (33 عنصر)
const hoodies = [
  { id: 1, imgs: [hoody1, hoody2, hoody3], name: "Hoody 1", price: "$1.98" },
  { id: 2, imgs: [hoody4, hoody5, hoody6], name: "Hoody 2", price: "$2.50" },
  { id: 3, imgs: [hoody7, hoody8, hoody9], name: "Hoody 3", price: "$3.00" },
  { id: 4, imgs: [hoody10, hoody11, hoody12], name: "Hoody 4", price: "$4.50" },
  { id: 5, imgs: [hoody13, hoody14, hoody15], name: "Hoody 5", price: "$5.00" },
  { id: 6, imgs: [hoody16, hoody17, hoody18], name: "Hoody 6", price: "$6.00" },
  { id: 7, imgs: [hoody19, hoody20, hoody21], name: "Hoody 7", price: "$6.50" },
  { id: 8, imgs: [hoody22, hoody23, hoody24], name: "Hoody 8", price: "$7.00" },
  { id: 9, imgs: [hoody25, hoody26, hoody27], name: "Hoody 9", price: "$7.50" },
  { id: 10, imgs: [hoody28, hoody29, hoody30], name: "Hoody 10", price: "$8.00" },
  { id: 11, imgs: [hoody31, hoody32, hoody33], name: "Hoody 11", price: "$8.50" },
  { id: 12, imgs: [hoody1, hoody2, hoody3], name: "Hoody 12", price: "$9.00" },
  { id: 13, imgs: [hoody4, hoody5, hoody6], name: "Hoody 13", price: "$9.50" },
  { id: 14, imgs: [hoody7, hoody8, hoody9], name: "Hoody 14", price: "$10.00" },
  { id: 15, imgs: [hoody10, hoody11, hoody12], name: "Hoody 15", price: "$10.50" },
  { id: 16, imgs: [hoody13, hoody14, hoody15], name: "Hoody 16", price: "$11.00" },
  { id: 17, imgs: [hoody16, hoody17, hoody18], name: "Hoody 17", price: "$11.50" },
  { id: 18, imgs: [hoody19, hoody20, hoody21], name: "Hoody 18", price: "$12.00" },
  { id: 19, imgs: [hoody22, hoody23, hoody24], name: "Hoody 19", price: "$12.50" },
  { id: 20, imgs: [hoody25, hoody26, hoody27], name: "Hoody 20", price: "$13.00" },
  { id: 21, imgs: [hoody28, hoody29, hoody30], name: "Hoody 21", price: "$13.50" },
  { id: 22, imgs: [hoody31, hoody32, hoody33], name: "Hoody 22", price: "$14.00" },
  { id: 23, imgs: [hoody1, hoody2, hoody3], name: "Hoody 23", price: "$14.50" },
  { id: 24, imgs: [hoody4, hoody5, hoody6], name: "Hoody 24", price: "$15.00" },
  { id: 25, imgs: [hoody7, hoody8, hoody9], name: "Hoody 25", price: "$15.50" },
  { id: 26, imgs: [hoody10, hoody11, hoody12], name: "Hoody 26", price: "$16.00" },
  { id: 27, imgs: [hoody13, hoody14, hoody15], name: "Hoody 27", price: "$16.50" },
  { id: 28, imgs: [hoody16, hoody17, hoody18], name: "Hoody 28", price: "$17.00" },
  { id: 29, imgs: [hoody19, hoody20, hoody21], name: "Hoody 29", price: "$17.50" },
  { id: 30, imgs: [hoody22, hoody23, hoody24], name: "Hoody 30", price: "$18.00" },
  { id: 31, imgs: [hoody25, hoody26, hoody27], name: "Hoody 31", price: "$18.50" },
  { id: 32, imgs: [hoody28, hoody29, hoody30], name: "Hoody 32", price: "$19.00" },
  { id: 33, imgs: [hoody31, hoody32, hoody33], name: "Hoody 33", price: "$19.50" },
];

export default function Home() {
  const navigate = useNavigate();

  const goToChild = (product) => {
    navigate("/child", { state: { product } });
  };

  return (
    <>
      {/* Video Section */}
      <section className={style.welcome}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className={style.backgroundVideo}
        >
          <source src={myVideo} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>

        {/* Shop Now أسفل الفيديو */}
        <div className={style.shopNowWrapper}>
          <button
            className={style.shopNowBtn}
            onClick={() => window.scrollTo({ top: 700, behavior: "smooth" })}
          >
            Shop Now
          </button>
        </div>

        {/* Marquee تحت الزر */}
        <div className={style.marquee}>
          <p>New arrivals every week! Check our latest hoodies collection.</p>
        </div>
      </section>

      {/* Hoodies Section */}
      <section id="hoodies" className={style.hoodiesSection}>
        <h2 className={style.sectionTitle}>Our Hoodies</h2>
        <div className={style.hoodiesContainer}>
          {hoodies.map((product) => (
            <div key={product.id} className={style.hoodyCard}>
              <img
                src={product.imgs[0]}
                alt={product.name}
                className={style.hoodyImage}
                onClick={() => goToChild(product)}
              />
              <p className={style.productName}>{product.name}</p>
              <p className={style.productPrice}>{product.price}</p>
              <button
                className={style.buyBtn}
                onClick={() => goToChild(product)}
              >
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
