import React, { useContext, useState } from "react";
import { TaskContext } from "../App";
import Task from "./Task";

function Listtask() {
  const { filterTasks } = useContext(TaskContext);
  const [filter, setFilter] = useState("all");

  const tasks = filterTasks(filter);

  return (
    <div>
      <div className="flex justify-center gap-3 mb-4">
        <button
          className={`px-3 py-1 rounded-lg ${
            filter === "all"
              ? "bg-green-500 text-white"
              : "bg-white text-blue-200 hover:bg-gray-100"
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`px-3 py-1 rounded-lg ${
            filter === "done"
              ? "bg-green-500 text-white"
              : "bg-white text-blue-200 hover:bg-gray-100"
          }`}
          onClick={() => setFilter("done")}
        >
          Done
        </button>
        <button
          className={`px-3 py-1 rounded-lg ${
            filter === "not"
              ? "bg-green-500 text-white"
              : "bg-white text-blue-200 hover:bg-gray-100"
          }`}
          onClick={() => setFilter("not")}
        >
          Not Done
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

export default Listtask;

