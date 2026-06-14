import { useState } from "react";
import UserContext from "./Context/UseContext";
import UserContextProvider from "./UserContext/UserContextProvider";
import Login from "./components/login";
import Profile from "./components/Profile";

function App() {
  return (
    <UserContextProvider>
      hello
      <Login />
      <Profile />
    </UserContextProvider>
  );
}

export default App;
