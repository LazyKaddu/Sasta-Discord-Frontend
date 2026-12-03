import React, { useState } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";

const LoginSignup = () => {
  const [isLogin, setisLogin] = useState(false);

  const changeState = () => {
    setisLogin((prev) => !prev);
  };

  return (
    <main className="min-h-screen w-full bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center p-6">
      {isLogin ? (
        <Login isLogin={isLogin} changeState={changeState} />
      ) : (
        <Signup isLogin={isLogin} changeState={changeState} />
      )}
    </main>
  );
};

export default LoginSignup;
