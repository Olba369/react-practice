import { useState } from "react";

export const Todo = () => {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]); // 🆕

  const handleInputChange = (event) => {
    setTitle(event.target.value);
  };

  const handleButtonClick = () => {
    const newTodo = {
      name: title,
      id: Math.random(),
      finished: false,
    };

    setTodos([...todos, newTodo]);
    setTitle("");
  };
  const handleDeleteTodo = (id) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };
  return (
    <div>
      <header>
        <input
          type="text"
          placeholder="Enter todo name"
          value={title}
          onChange={handleInputChange}
        />
        <button onClick={handleButtonClick}>Submit</button>
      </header>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.name}
            <button onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
