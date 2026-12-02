import { useState } from "react";
import Color from "./components/color";

function App() {
  let [counter, setcounter] = useState(0);
  let [color, setcolor] = useState("");

  const increase = () => {
    if (counter < 20) {
      setcounter(counter + 1);
    }
  };

  const decrease = () => {
    if (counter > 0) {
      setcounter(counter - 1);
    }
  };

  return (
    <>
      <section
        className="bg-purple-900 text-violet-200 flex flex-col justify-center items-center min-h-screen space-y-2 duration-200"
        style={color ? { backgroundColor: color } : {}}
      >
        <h1>Nitin Here Learning!</h1>
        <p>Counter: {counter}</p>
        <button onClick={increase}>ADD Value</button>
        <button onClick={decrease}>Remove Value</button>
      </section>
      <Color setcolor={setcolor} />
    </>
  );
}

export default App;
