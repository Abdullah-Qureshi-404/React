import React from "react";

export default function About() {
  // Each concept used in this project
  const concepts = [
    {
      name: "useState",
      color: "border-blue-500",
      desc: "Used in the Tasks and Contact pages to control form input fields.",
    },
    {
      name: "useEffect",
      color: "border-purple-500",
      desc: "Used in Tasks to update the browser tab title whenever pending tasks change.",
    },
    {
      name: "useContext",
      color: "border-pink-500",
      desc: "UserContext is created in Layout and consumed in Home to show the username without passing props.",
    },
    {
      name: "useMemo",
      color: "border-yellow-500",
      desc: "Used in Home to calculate total, completed, and pending task counts efficiently.",
    },
    {
      name: "Redux Toolkit",
      color: "border-indigo-500",
      desc: "Global task state managed with a Redux slice. Actions: addTask, removeTask, toggleTask.",
    },
    {
      name: "React Router",
      color: "border-green-500",
      desc: "Multiple pages using React Router DOM with NavLink, Link, Route, and Outlet.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          About TaskBoard
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          A personal task planner built by combining all key React concepts into
          one clean, real-world project.
        </p>
      </div>

      {/* Concept Cards */}
      <div className="grid sm:grid-cols-2 gap-6">
        {concepts.map((item) => (
          <div
            key={item.name}
            className={`bg-white rounded-xl shadow p-6 border-l-4 ${item.color}`}
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {item.name}
            </h3>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
