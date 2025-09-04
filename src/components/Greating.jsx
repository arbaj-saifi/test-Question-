import React, { useState } from "react";

const Greeting = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  return (
    <div>
      <h1>
        Hello, {name ? name : "Guest"}! You are {age ? age : "Guest"} Years old
      </h1>
      {/* <Greeting name="John" age={25} /> */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "10px", fontSize: "16px" }}
        />
        <input
          type="text"
          placeholder="enter your age"
          onChange={(e) => setAge(e.target.value)}
          style={{ padding: "10px", fontSize: "16px" }}
        />
      </div>
    </div>
  );
};

export default Greeting;
