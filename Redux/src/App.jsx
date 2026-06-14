import AddTodo from "./components/AddTodo";
import Todos from "./components/todos";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="p-6 max-w-md w-full bg-white rounded-2xl shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-indigo-600">
          Learn About Redux Toolkit
        </h1>
        <AddTodo />
        <Todos />
      </div>
    </div>
  );
}

export default App;
