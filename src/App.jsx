import "./App.css";
import { useContext } from "react";
import { TodoContext } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";

function App() {
  const { todos } = useContext(TodoContext);

  return (
    <div className="app">
      <h1>ToDo List</h1>

      <p>Total de tarefas: <strong>{todos.length}</strong></p>

      <TodoForm />

      <TodoFilters />

      <TodoList />
    </div>
  );
}

export default App;