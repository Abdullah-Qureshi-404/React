import React, { useContext, useState } from "react";
import UserContext from "../Context/UseContext";

function Profile() {
  const { user } = useContext(UserContext);
  if (!user) return <div>Please Login</div>;

  return <div>WelCome {user.userName}</div>;
}

export default Profile;
