import React, { useState, useContext } from "react";
import { TaskContext } from "../App";

function Task({ task }) {
  const { toggleTask, editTask } = useContext(TaskContext);
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    editTask(task.id, newDesc);
    setIsEditing(false);
  };

  return (
    <div
      className={`flex items-center p-3 rounded-lg bg-white shadow ${
        task.isDone ? "opacity-70" : ""
      }`}
    >
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => toggleTask(task.id)}
        className="mr-3 w-5 h-5 text-blue-600"
      />
      {isEditing ? (
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="text-black flex-1 px-2 py-1 border border-gray-300 rounded-lg focus:outline-none"
          />
          <button
            onClick={handleEdit}
            className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Save
          </button>
        </div>
      ) : (
        <>
          <span
            className={`flex-1 ${
              task.isDone ? "line-through text-gray-500" : "text-gray-800"
            }`}
          >
            {task.description}
          </span>
          <button
            onClick={() => setIsEditing(true)}
            className="px-3 py-1  text-white rounded-lg hover:bg-yellow-600"
          >
            Edit
          </button>
        </>
      )}
    </div>
  );
}

export default Task;

