import React, { useState } from "react";

const ColorChanges = () => {
  const [color, setColor] = useState("black");
  const [index, setIndex] = useState(0);

  const colors = ["black", "white", "green"];

  const handleClick = () => {
    const newIndex = (index + 1) % colors.length;
    setIndex(newIndex);
    setColor(colors[newIndex]);
  };

  return (
    <div>
      <h1 style={{ backgroundColor: color }}>Change my color</h1>
      <button onClick={handleClick}>color</button>
    </div>
  );
};

export default ColorChanges;
