import { useContext, useMemo } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";
import "./TodoList.css";

function TodoList() {
    const { todos, filter } = useContext(TodoContext);

    const filteredTodos = useMemo(() => {
        switch (filter) {
            case "completed":
                return todos.filter(todo => todo.completed);

            case "pending":
                return todos.filter(todo => !todo.completed);

            default:
                return todos;
        }
    }, [todos, filter]);

    if (filteredTodos.length === 0) {
        return <p>Nenhuma tarefa encontrada.</p>;
    }

    return (
        <ul>
            {filteredTodos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                />
            ))}
        </ul>
    );
}

export default TodoList;