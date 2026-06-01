import { useState } from "react";
import "../csscomponent/addlist.css";

function Addlist() {
  const [quantity, setQuantity] = useState(0);

  const increase = () => {
    setQuantity((current) => Math.min(current + 1, 100)); //เพื่มจำนวน
  };

  const decrease = () => {
    setQuantity((current) => Math.max(current - 1, 0)); // ลดจำนวน
  };

  return (
    <section>
      <div className="custom-number-input">
        <input type="number" min="0" max="100" value={quantity} readOnly/>
        <div className="nav-buttons">
          <button type="button" className="nav-btn up" onClick={increase}>
            +
          </button>
          <button type="button" className="nav-btn down" onClick={decrease}>
            -
          </button>
        </div>
      </div>
    </section>
  );
}

export default Addlist;
