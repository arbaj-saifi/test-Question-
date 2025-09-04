import React, { useState } from "react";

const InputDisplay = () => {
  const [inputValue, setInputValue] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1> Text. {inputValue}</h1>
      <input
        type="text"
        placeholder="Enter something"
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: "10px", fontSize: "16px" }}
      />
    </div>
  );
};

export default InputDisplay;
