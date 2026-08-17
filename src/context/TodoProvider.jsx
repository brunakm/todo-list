import { useState } from "react";
import { TodoContext } from "./TodoContext";
import useLocalStorage from "../hooks/useLocalStorage";

export function TodoProvider({ children }) {
    const [todos, setTodos] = useLocalStorage("todos", []);
    const [filter, setFilter] = useState("all");

    function addTodo(text) {
        const newTodo = {
            id: Date.now(),
            text,
            completed: false,
        };

        setTodos((prevTodos) => [...prevTodos, newTodo]);
    }

    function removeTodo(id) {
        setTodos((prevTodos) =>
            prevTodos.filter((todo) => todo.id !== id)
        );
    }

    function toggleTodo(id) {
        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    }

    return (
        <TodoContext.Provider
            value={{
                todos,
                setTodos,
                addTodo,
                removeTodo,
                toggleTodo,
                filter,
                setFilter,
            }}
        >
            {children}
        </TodoContext.Provider>
    );
}