import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, removeTask, toggleTask } from "../../Feature/tasks/taskSlice";

export default function Tasks() {
  // useState - controls the input field
  const [input, setInput] = useState("");

  // Redux - read tasks from store + dispatch actions
  const tasks = useSelector((state) => state.tasks.tasks);
  const dispatch = useDispatch();

  // useEffect - updates the browser tab title whenever tasks change
  useEffect(() => {
    const pending = tasks.filter((t) => !t.completed).length;
    document.title =
      pending > 0 ? `(${pending}) Tasks Pending - TaskBoard` : "TaskBoard";
  }, [tasks]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!input.trim()) return; // skip empty input
    dispatch(addTask(input.trim()));
    setInput(""); // clear input after adding
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        My Tasks ??
      </h1>

      {/* Add Task Form */}
      <form onSubmit={handleAdd} className="flex gap-2 mb-8">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What do you need to do?"
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
        >
          Add
        </button>
      </form>

      {/* Empty state */}
      {tasks.length === 0 ? (
        <p className="text-center text-gray-400 mt-10">
          No tasks yet. Add one above! ??
        </p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 shadow-sm"
            >
              {/* Checkbox + Task Text */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => dispatch(toggleTask(task.id))}
                  className="w-4 h-4 accent-indigo-600 cursor-pointer"
                />
                <span
                  className={`text-gray-700 ${
                    task.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {task.text}
                </span>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => dispatch(removeTask(task.id))}
                className="text-red-400 hover:text-red-600 text-sm font-medium transition"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
