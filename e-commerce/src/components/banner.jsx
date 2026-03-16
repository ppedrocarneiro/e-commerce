import { useState, useEffect } from "react";
import "./banner.css";

import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";
function Banner() {
  const images = [banner1, banner2, banner3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

return (
    <div className="banner">

      <div
        className="banner-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >

        {images.map((img, index) => (
          <img key={index} src={img} alt="banner" />
        ))}

      </div>

    </div>
  );
}

export default Banner;
