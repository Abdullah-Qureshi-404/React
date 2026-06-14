import React, { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { UserContext } from "../../Layout";

export default function Home() {
  // useContext - reading username from Layout (no prop drilling needed)
  const { username } = useContext(UserContext);

  // useSelector - reading tasks from Redux store
  const tasks = useSelector((state) => state.tasks.tasks);

  // useMemo - these numbers only recalculate when tasks array changes
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [tasks]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Welcome Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          Welcome back, {username}! ??
        </h1>
        <p className="text-gray-500 text-lg">
          Stay organized. Track your tasks every day.
        </p>
        <Link
          to="/tasks"
          className="inline-block mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
        >
          Go to My Tasks ?
        </Link>
      </div>

      {/* Stats Cards - powered by useMemo */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-indigo-500">
          <p className="text-4xl font-bold text-indigo-600">{stats.total}</p>
          <p className="text-gray-500 mt-2">Total Tasks</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-green-500">
          <p className="text-4xl font-bold text-green-600">{stats.completed}</p>
          <p className="text-gray-500 mt-2">Completed ?</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center border-t-4 border-yellow-500">
          <p className="text-4xl font-bold text-yellow-500">{stats.pending}</p>
          <p className="text-gray-500 mt-2">Pending ?</p>
        </div>
      </div>

      {/* Tip if no tasks */}
      {stats.total === 0 && (
        <p className="text-center text-gray-400 mt-10 text-sm">
          You have no tasks yet.{" "}
          <Link to="/tasks" className="text-indigo-500 hover:underline">
            Add your first task ?
          </Link>
        </p>
      )}
    </div>
  );
}
