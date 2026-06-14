import React, { createContext } from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { Outlet } from "react-router-dom";

// UserContext - so any page can read the username without passing props
export const UserContext = createContext();

function Layout() {
  return (
    <UserContext.Provider value={{ username: "Developer" }}>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </UserContext.Provider>
  );
}

export default Layout;
