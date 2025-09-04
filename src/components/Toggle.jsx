import React, { useState } from "react";

const Toggles = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      {toggle && <p>This text appears and disappears!</p>}
      <button
        onClick={() => setToggle(!toggle)}
        style={{ padding: "10px", fontSize: "16px" }}
      >
        Toggle {toggle ? "hide" : "Show"}
      </button>
    </div>
  );
};

export default Toggles;
