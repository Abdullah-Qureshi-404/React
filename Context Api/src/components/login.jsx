import React, { useContext, useState } from "react";
import UserContext from "../Context/UseContext";

function Login() {
  const [userName, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(UserContext);
  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ userName, password });
  };
  return (
    <div>
      <h2>login</h2>
      <input
        type="text "
        placeholder="username"
        value={userName}
        onChange={(e) => {
          setUsername(e.target.value);
        }}
      />
      {" "}
      <input
        type="text "
        placeholder="password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />
      <button onClick={handleSubmit}> Submit</button>
    </div>
  );
}

export default Login;
