import { useState, useEffect } from "react";

export const Box = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("1. Box появился (mount)");

    return () => {
      console.log("3. Box исчез (unmount)");
    };
  }, []);

  useEffect(() => {
    console.log("2. count изменился:", count);
  }, [count]);

  return (
    <div>
      <h2>I am a Box 📦 Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
};
