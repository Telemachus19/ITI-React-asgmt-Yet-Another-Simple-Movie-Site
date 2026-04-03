import { useState } from "react";
// import hero from '../assets/hero.png'
// import reactLogo from '../assets/react.svg'
// import viteLogo from '../assets/vite.svg'
import wallhavenOne from "../assets/wallhaven-83w682.jpg";
import wallhavenTwo from "../assets/wallhaven-zpxv2o.jpg";

function Slider() {
  const images = [wallhavenOne, wallhavenTwo];
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((current) => (current + 1) % images.length);
  };

  const prev = () => {
    setIndex((current) => (current - 1 + images.length) % images.length);
  };

  return (
    <div>
      <img src={images[index]} alt="slide" width={400} />
      <div>
        <button onClick={prev}>Prev</button>
        <button onClick={next}>Next</button>
      </div>
    </div>
  );
}

export default Slider;
