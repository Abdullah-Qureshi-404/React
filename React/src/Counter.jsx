import React, { useState } from "react";

function Counter({ render }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);

  // Call the render prop, passing values
  return <>{render(count, increment)}</>;
}

export default Counter;
