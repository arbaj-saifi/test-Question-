import React, { useState } from "react";

const CounterComponents = () => {
  const [count, setCount] = useState(0);

  // counter increment decrement  logic

  const handleclick = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <h1>{count}</h1>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={() => handleclick()}>increment</button>
        <button onClick={() => setCount(count - 1)}>decrement</button>
      </div>
    </div>
  );
};

export default CounterComponents;
