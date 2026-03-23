import React from "react";

const List = ({ data, updateList }) => {

    const deleteTask = (indexToDelete) => {
        const newTasks = data.filter((_, index) => index !== indexToDelete);
        updateList(newTasks);
    };

    return (
        <>
            <div className="card shadow mt-4">
                <div className="card-header bg-warning text-withe">
                    <h5 className="mb-0">Task to do <span className="badge bg-light text-primary ms-2">{data.length}</span>
                    </h5>
                </div>
                <ul className="list-group list-group-flush">
                    {data.map((el, i) => (
                        <li
                            key={i}
                            className="list-group-item px-4 py-3 fs-5 d-flex justify-content-between align-items-center"
                        >
                            <span>{el}</span>
                            {/* Botón de eliminar (X) */}
                            <button
                                className="btn btn-sm btn-outline-danger rounded-circle fancy"
                                onClick={() => deleteTask(i)}
                                title="Delete"
                            >
                                ×
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};

export default List;