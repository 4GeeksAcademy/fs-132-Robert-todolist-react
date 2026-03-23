import React, { useState } from "react";

const Taskform = ({ list, updateList }) => {

    const [task, setTask] = useState('');

    const handleChange = e => {
        setTask(e.target.value)
    };
    const handleSubmit = e => {

        // obligado para cualquier SPA --> evita qque la pagina se recargue y pierda la informacion en los estados
        e.preventDefault();

        // Evitamos añadir tareas vacías o solo espacios
        if (!task.trim()) return;

        updateList([...list, task.trim()]);// --> estoy modificando desde el hijo el estado del padre
        // Limpiamos el input
        setTask('');
    };

    return (
        <form onSubmit={handleSubmit} className="input-group mb-4 shadow-sm" >
            <input
                type="text"
                className="form-control form-control-lg"
                value={task}
                onChange={handleChange}
                placeholder="Write a task"
                autoFocus
            />
            <input type="submit" hidden />
            {/* magia negra --> hidden */}
        </form>
    );
};

export default Taskform;