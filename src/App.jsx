import React, { createContext, useState } from "react";
import Addtask from "./components/Addtask";
import Listtask from "./components/Listtask";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export const TaskContext = createContext();

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, description: "Learn React", isDone: false },
    { id: 2, description: "Build a Todo App", isDone: true },
  ]);

  const addTask = (description) => {
    const newTask = { id: Date.now(), description, isDone: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, isDone: !t.isDone } : t)));
  };

  const editTask = (id, newDescription) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, description: newDescription } : t)));
  };

  const filterTasks = (status) => {
    if (status === "done") return tasks.filter((t) => t.isDone);
    if (status === "not") return tasks.filter((t) => !t.isDone);
    return tasks;
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleTask, editTask, filterTasks }}>
  <div className="flex items-center justify-center w-screen h-screen bg-gradient-to-r from-blue-400 to-purple-500">
 
  <div className="w-full max-w-lg p-8 bg-blue-200 rounded-2xl shadow-xl">
    <h1 className="text-2xl font-bold text-center mb-6 text-gray-800"> <FontAwesomeIcon icon={faCheck} className="text-green-500" />Todo  App</h1>
   

          <Addtask />
          <Listtask />
        </div>
      </div>
    </TaskContext.Provider>
  );
}

export default App;




