import React, { useState, useContext } from "react";
import { TaskContext } from "../App";

function Addtask() {
  const { addTask } = useContext(TaskContext);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        type="text"
        value={input}
        placeholder=" Add new task..."
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 px-3 py-2 rounded-lg border  text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg font-semibold text-white shadow"
      >
        Add
      </button>
    </form>
  );
}

export default Addtask;

