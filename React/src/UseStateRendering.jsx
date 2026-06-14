import React, { useState } from "react";

function UseStateRendering() {
  const [count, setCount] = useState(0);
  console.log("UseState Rendering");

  const increaseCount = () => {
    setCount((prev) => prev + 1);
  };
  return (
    <div>
      <button onClick={increaseCount}> Count - {count}</button>
      <br />
      <button onClick={() => setCount(0)}>Reset</button>
      <br />
      <button onClick={() => setCount(5)}>Update to count 5</button>
    </div>
  );
}

export default UseStateRendering;
