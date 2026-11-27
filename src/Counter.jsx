import { useState } from "react";

export const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

   const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h1>Count value: {count}</h1>
      <button onClick={handleIncrement}>Increment + 1</button>
            <button onClick={handleDecrement}>Decrement - 1</button>

    </div>
  );
};
