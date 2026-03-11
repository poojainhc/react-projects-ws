import { useState } from "preact/hooks";
import "./app.css";

export function App() {
  const [show, setShow] = useState(false);
  const [pstate, setPstate] = useState(false);
  const [tasks, setTasks] = useState([]);

  const addTask = (e) => {
    e.preventDefault();

    let ToDo = e.target.ToDo.value.trim();

    if (!ToDo) return;

    // check duplicate
    if (!tasks.some(task => task.text === ToDo)) {
      setTasks([...tasks, { text: ToDo, completed: false }]);
    } else {
      alert("ToDo already exists");
    }

    e.target.ToDo.value = "";
  };

  // mark task complete
  const toggleComplete = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );

    setTasks(updatedTasks);
  };

  return (
    <>
      <div className="title text-3xl font-bold flex items-center justify-center">
        <h1>To-Do List for Task Management</h1>
      </div>

      <div>
        <form onSubmit={addTask}>
          <input
            type="text"
            name="ToDo"
            placeholder="Enter your task"
            className="border-2 border-gray-300 rounded-md p-2 m-2"
          />

          <button
            className="btn bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-2.5"
            type="submit"
          >
            Add Task
          </button>
        </form>

        {/* Task List */}
        <div className="task-list">
          {tasks.map((task, index) => (
            <div
              key={index}
              className="task-item bg-blue-200 p-2 m-2 rounded flex justify-between"
            >
              <ul>
                <li
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </li>
              </ul>

              <button
                className="text-red-600 font-bold"
                onClick={() => toggleComplete(index)}
              >
                ❌
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* State management example */}
      <div className="title text-3xl font-bold underline">
        <h1>State Management</h1>
      </div>

      <button
        className="btn bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-2.5"
        onClick={() => setShow(!show)}
      >
        Toggle Menu
      </button>

      <div className={`menu ${show ? "menu-active" : ""} bg-yellow-200`}>
        <ul>
          <li>Home</li>
          <li>Contact</li>
          <li>About</li>
          <li>Service</li>
        </ul>
      </div>

      {/* Password show hide */}
      <div>
        <input
          type={pstate ? "text" : "password"}
          className="border-2 border-gray-300 rounded-md p-2 m-2"
          placeholder="Enter password"
        />

        <button
          className="btn bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded m-2.5"
          onClick={() => setPstate(!pstate)}
        >
          {pstate ? "Hide" : "Show"}
        </button>
      </div>
    </>
  );
}