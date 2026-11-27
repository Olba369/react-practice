import { useState } from "react";
import { Counter } from "./Counter";
import { Todo } from "./Todo";
import { Box } from "./Box";
import { Users } from "./Users";

function App() {
  const [isVisible, setIsVisible] = useState(false);

  const handleToggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <Counter />
      <Todo />
      <Users />

      <button onClick={handleToggleVisibility}>Toggle visibility</button>
      {isVisible && <Box />}
    </div>
  );
}

export default App;
