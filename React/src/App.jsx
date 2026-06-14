import { useState } from "react";
import React from "react";
import Form from "./form";
import MyForm from "./refs";
import Counter from "./Counter";
import Components from "./components";
import PostForm from "./postForm";
import MouseCoordinate from "./MpuseCoordinate";
import DataFetching from "./DataFetching";
import UseContext from "./UseContext";
import UseMemo from "./useMemo";
import UseStateRendering from "./UseStateRendering";

export const UserContext = React.createContext();

const pages = [
  { label: "UseState Rendering", component: <UseStateRendering /> },
  { label: "Form",               component: <Form /> },
  { label: "Refs",               component: <MyForm /> },
  {
    label: "Counter",
    component: (
      <Counter
        render={(count, increment) => (
          <div>
            <p>Count: {count}</p>
            <button onClick={increment}>Increase</button>
          </div>
        )}
      />
    ),
  },
  { label: "Components",       component: <Components /> },
  { label: "Post Form",        component: <PostForm /> },
  { label: "Mouse Coordinate", component: <MouseCoordinate /> },
  { label: "Data Fetching",    component: <DataFetching /> },
  {
    label: "Use Context",
    component: (
      <UserContext.Provider value={{ name: "Abdullah", age: 10 }}>
        <UseContext />
      </UserContext.Provider>
    ),
  },
  { label: "useMemo", component: <UseMemo /> },
];
function App() {
  const [activePage, setActivePage] = useState(0);

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      {/* Navigation Bar */}
      <nav
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          padding: "12px 16px",
          background: "#1e293b",
        }}
      >
        {pages.map((page, index) => (
          <button
            key={index}
            onClick={() => setActivePage(index)}
            style={{
              padding: "6px 14px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              background: activePage === index ? "#6366f1" : "#334155",
              color: "#fff",
              fontWeight: activePage === index ? "bold" : "normal",
            }}
          >
            {page.label}
          </button>
        ))}
      </nav>

      {/* Active Page Content */}
      <div style={{ padding: "24px" }}>{pages[activePage].component}</div>
    </div>
  );
}

export default App;
