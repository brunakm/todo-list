import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import "./TodoFilters.css"

function TodoFilters() {
    const { filter, setFilter } = useContext(TodoContext);

    return (
        <div className="filters">
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>
                Todas
            </button>

            <button className={filter === "pending" ? "active" : ""} onClick={() => setFilter("pending")}>
                Pendentes
            </button>

            <button className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>
                Concluídas
            </button>
        </div>
    );
}

export default TodoFilters;