import React from "react";
import style from "./Parent.module.css";
import { useNavigate } from "react-router-dom";

// استيراد الفيديو
import myVideo from "../../assets/video/Video.mp4";

// استيراد الصور من فولدر sweat (sweat1 إلى sweat33)
import sweat1 from "../../assets/sweat/sweat1.jpg";
import sweat2 from "../../assets/sweat/sweat2.jpg";
import sweat3 from "../../assets/sweat/sweat3.jpg";
import sweat4 from "../../assets/sweat/sweat4.jpg";
import sweat5 from "../../assets/sweat/sweat5.jpg";
import sweat6 from "../../assets/sweat/sweat6.jpg";
import sweat7 from "../../assets/sweat/sweat7.jpg";
import sweat8 from "../../assets/sweat/sweat8.jpg";
import sweat9 from "../../assets/sweat/sweat9.jpg";
import sweat10 from "../../assets/sweat/sweat10.jpg";
import sweat11 from "../../assets/sweat/sweat11.jpg";
import sweat12 from "../../assets/sweat/sweat12.jpg";
import sweat13 from "../../assets/sweat/sweat13.jpg";
import sweat14 from "../../assets/sweat/sweat14.jpg";
import sweat15 from "../../assets/sweat/sweat15.jpg";
import sweat16 from "../../assets/sweat/sweat16.jpg";
import sweat17 from "../../assets/sweat/sweat17.jpg";
import sweat18 from "../../assets/sweat/sweat18.jpg";
import sweat19 from "../../assets/sweat/sweat19.jpg";
import sweat20 from "../../assets/sweat/sweat20.jpg";
import sweat21 from "../../assets/sweat/sweat21.jpg";
import sweat22 from "../../assets/sweat/sweat22.jpg";
import sweat23 from "../../assets/sweat/sweat23.jpg";
import sweat24 from "../../assets/sweat/sweat24.jpg";
import sweat25 from "../../assets/sweat/sweat25.jpg";
import sweat26 from "../../assets/sweat/sweat26.jpg";
import sweat27 from "../../assets/sweat/sweat27.jpg";
import sweat28 from "../../assets/sweat/sweat28.jpg";
import sweat29 from "../../assets/sweat/sweat29.jpg";
import sweat30 from "../../assets/sweat/sweat30.jpg";
import sweat31 from "../../assets/sweat/sweat31.jpg";
import sweat32 from "../../assets/sweat/sweat32.jpg";
import sweat33 from "../../assets/sweat/sweat33.jpg";

// مصفوفة الصور
const sweats = [
  { id: 1, imgs: [sweat1, sweat2, sweat3], name: "Sweat 1", price: "$1.98" },
  { id: 2, imgs: [sweat4, sweat5, sweat6], name: "Sweat 2", price: "$2.50" },
  { id: 3, imgs: [sweat7, sweat8, sweat9], name: "Sweat 3", price: "$3.00" },
  { id: 4, imgs: [sweat10, sweat11, sweat12], name: "Sweat 4", price: "$4.50" },
  { id: 5, imgs: [sweat13, sweat14, sweat15], name: "Sweat 5", price: "$5.00" },
  { id: 6, imgs: [sweat16, sweat17, sweat18], name: "Sweat 6", price: "$6.00" },
  { id: 7, imgs: [sweat19, sweat20, sweat21], name: "Sweat 7", price: "$6.50" },
  { id: 8, imgs: [sweat22, sweat23, sweat24], name: "Sweat 8", price: "$7.00" },
  { id: 9, imgs: [sweat25, sweat26, sweat27], name: "Sweat 9", price: "$7.50" },
  { id: 10, imgs: [sweat28, sweat29, sweat30], name: "Sweat 10", price: "$8.00" },
  { id: 11, imgs: [sweat31, sweat32, sweat33], name: "Sweat 11", price: "$8.50" },
  { id: 12, imgs: [sweat1, sweat2, sweat3], name: "Sweat 12", price: "$9.00" },
  { id: 13, imgs: [sweat4, sweat5, sweat6], name: "Sweat 13", price: "$9.50" },
  { id: 14, imgs: [sweat7, sweat8, sweat9], name: "Sweat 14", price: "$10.00" },
  { id: 15, imgs: [sweat10, sweat11, sweat12], name: "Sweat 15", price: "$10.50" },
  { id: 16, imgs: [sweat13, sweat14, sweat15], name: "Sweat 16", price: "$11.00" },
  { id: 17, imgs: [sweat16, sweat17, sweat18], name: "Sweat 17", price: "$11.50" },
  { id: 18, imgs: [sweat19, sweat20, sweat21], name: "Sweat 18", price: "$12.00" },
  { id: 19, imgs: [sweat22, sweat23, sweat24], name: "Sweat 19", price: "$12.50" },
  { id: 20, imgs: [sweat25, sweat26, sweat27], name: "Sweat 20", price: "$13.00" },
  { id: 21, imgs: [sweat28, sweat29, sweat30], name: "Sweat 21", price: "$13.50" },
  { id: 22, imgs: [sweat31, sweat32, sweat33], name: "Sweat 22", price: "$14.00" },
  { id: 23, imgs: [sweat1, sweat2, sweat3], name: "Sweat 23", price: "$14.50" },
  { id: 24, imgs: [sweat4, sweat5, sweat6], name: "Sweat 24", price: "$15.00" },
  { id: 25, imgs: [sweat7, sweat8, sweat9], name: "Sweat 25", price: "$15.50" },
  { id: 26, imgs: [sweat10, sweat11, sweat12], name: "Sweat 26", price: "$16.00" },
  { id: 27, imgs: [sweat13, sweat14, sweat15], name: "Sweat 27", price: "$16.50" },
  { id: 28, imgs: [sweat16, sweat17, sweat18], name: "Sweat 28", price: "$17.00" },
  { id: 29, imgs: [sweat19, sweat20, sweat21], name: "Sweat 29", price: "$17.50" },
  { id: 30, imgs: [sweat22, sweat23, sweat24], name: "Sweat 30", price: "$18.00" },
  { id: 31, imgs: [sweat25, sweat26, sweat27], name: "Sweat 31", price: "$18.50" },
  { id: 32, imgs: [sweat28, sweat29, sweat30], name: "Sweat 32", price: "$19.00" },
  { id: 33, imgs: [sweat31, sweat32, sweat33], name: "Sweat 33", price: "$19.50" },
];

export default function Parent() {
  const navigate = useNavigate();

  const goToRegister = (product) => {
    navigate("/register", { state: { product } });
  };

  return (
    <>
      <section className={style.welcome}>
        <video autoPlay loop muted playsInline className={style.backgroundVideo}>
          <source src={myVideo} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>

        <div className={style.shopNowWrapper}>
          <button
            className={style.shopNowBtn}
            onClick={() => window.scrollTo({ top: 700, behavior: "smooth" })}
          >
            Shop Now
          </button>
        </div>

        <div className={style.marquee}>
          <p>New arrivals every week! Check our latest sweats collection.</p>
        </div>
      </section>

      <section id="sweats" className={style.hoodiesSection}>
        <h2 className={style.sectionTitle}>Our Sweat Pants</h2>
        <div className={style.hoodiesContainer}>
          {sweats.map((product) => (
            <div key={product.id} className={style.hoodyCard}>
              <img
                src={product.imgs[0]}
                alt={product.name}
                className={style.hoodyImage}
                onClick={() => goToRegister(product)}
              />
              <p className={style.productName}>{product.name}</p>
              <p className={style.productPrice}>{product.price}</p>
              <button
                className={style.buyBtn}
                onClick={() => goToRegister(product)}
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
