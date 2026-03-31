import { useState } from "react";

function VD() {
  const [count, setCount] = useState(0);
  console.log("Component Rendered");

  return (
    <div>

        <h1>React Counter </h1>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>

      </div>
    )
  }
  
  export default VD;