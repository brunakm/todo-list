import { memo, useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import { FaTrashAlt} from "react-icons/fa"
import "./TodoItem.css";

function TodoItem({ todo }) {
    const { toggleTodo, removeTodo } = useContext(TodoContext);

    return (
        <li className="todo-item">
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
            />

            <span
                className={todo.completed ? "completed" : ""}
            >
                {todo.text}
            </span>

            <button className="delete-btn" onClick={() => removeTodo(todo.id)}>
                <FaTrashAlt />
            </button>
        </li>
    );
}

export default memo(TodoItem);