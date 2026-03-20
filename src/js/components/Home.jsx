import React, { useState, useEffect } from "react";

//create your first component
const Home = () => {
    const [inputValue, setInputValue] = useState("");
    const [todos, setTodos] = useState([]);
    const user = "oskar089";
    const baseUrl = `https://playground.4geeks.com/todo`;

    // 1. CARGAR TAREAS (GET)
    const getTasks = () => {
        fetch(`${baseUrl}/users/${user}`)
            .then(resp => {
                if (resp.status === 404) return createUser();
                if (!resp.ok) throw Error("Error al obtener tareas");
                return resp.json();
            })
            .then(data => {
                if (data) setTodos(data.todos);
            })
            .catch(error => console.log(error));
    };

    // 2. CREAR USUARIO (POST)
    const createUser = () => {
        fetch(`${baseUrl}/users/${user}`, { method: "POST" })
            .then(() => getTasks())
            .catch(error => console.log(error));
    };

    // 3. AGREGAR TAREA (POST)
    const addTask = (e) => {
        if (e.key === "Enter" && inputValue.trim() !== "") {
            const newTask = { label: inputValue.trim(), is_done: false };
            
            fetch(`${baseUrl}/todos/${user}`, {
                method: "POST",
                body: JSON.stringify(newTask),
                headers: { "Content-Type": "application/json" }
            })
            .then(resp => {
                if (!resp.ok) throw Error("No se pudo agregar la tarea");
                return resp.json();
            })
            .then(() => {
                setInputValue("");
                getTasks();
            })
            .catch(error => console.log(error));
        }
    };

    // 4. ELIMINAR TAREA (DELETE)
    const deleteTask = (todoId) => {
        fetch(`${baseUrl}/todos/${todoId}`, { method: "DELETE" })
            .then(resp => {
                if (!resp.ok) throw Error("No se pudo borrar");
                getTasks(); 
            })
            .catch(error => console.log(error));
    };

    // 5. BOTÓN DE LIMPIEZA TOTAL
    const clearAll = () => {
        // eliminar al usuario borra todas sus tareas
        fetch(`${baseUrl}/users/${user}`, { method: "DELETE" })
            .then(() => {
                setTodos([]); // Limpia la pantalla
                createUser(); // Recrea el usuario para que esté listo para usarse
            })
            .catch(error => console.log(error));
    };

    // useEffect para cargar al iniciar la app
    useEffect(() => {
        getTasks();
    }, []);

    return (
        <div className="container mt-5">
            <h1 className="text-center todo-header">todos</h1>
            <div className="todo-container shadow">
                <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                        <input
                            type="text"
                            className="form-control border-0 fs-4"
                            placeholder="Tarea y usuario en API"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={addTask}
                        />
                    </li>

                    {todos.length === 0 ? (
                        <li className="list-group-item text-muted py-3">No hay tareas, añadir tareas</li>
                    ) : (
                        todos.map((todo) => (
                            <li key={todo.id} className="list-group-item d-flex justify-content-between align-items-center todo-item fs-4 py-3">
                                {todo.label}
                                <span className="delete-icon text-danger" onClick={() => deleteTask(todo.id)}>
                                    <i className="fas fa-times"></i>
                                </span>
                            </li>
                        ))
                    )}
                    <li className="list-group-item footer-text text-muted py-1 d-flex justify-content-between align-items-center">
                        <small>{todos.length} Elementos restantes</small>
                        <button className="btn btn-sm btn-outline-danger border-0" onClick={clearAll}>Borrar Todo</button>
                    </li>
                </ul>
            </div>
            <div className="stack-1 shadow-sm mx-auto"></div>
            <div className="stack-2 shadow-sm mx-auto"></div>
        </div>
    );
};

export default Home;