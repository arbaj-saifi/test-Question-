import { useState } from "react";
import CounterComponents from "./components/Counter";
import InputDisplay from "./components/inputDisplay";
import Toggles from "./components/Toggle";
import ColorChanges from "./components/ColorChange";
import Greeting from "./components/Greating";
import ProductCart from "./components/productCart";
import "./App.css";

function App() {
  return (
    <>
      <CounterComponents />
      <InputDisplay />
      <Toggles />
      <ColorChanges />
      <Greeting />
      <ProductCart />
    </>
  );
}

export default App;
