import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

axios.defaults.withCredentials = true;

const Login = ({ isLogin, changeState }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [Error, setError] = useState("");
  const navigate = useNavigate();

  const changeUsername = (e) => {
    setUsername(e.target.value);
  };
  const changePassword = (e) => {
    setPassword(e.target.value);
  };

  const showError = () => toast.error("Invalid credentials");
  const showSuccess = () => toast.success("Signed in successfully");

  const setCookies = (data) => {
    Cookies.set("userId", data.user._id);
    Cookies.set("userName", username);
    navigate("/home");
  };

  const SubmitChange = (e) => {
    e.preventDefault();
    setError("");
    axios
      .post("http://localhost:4000/api/user/login", {
        username,
        password,
        headers: {
          Authorization: `Bearer ${Cookies.get("token")}`,
        },
        withCredentials: true,
      })
      .then((response) => {
        showSuccess();
        setTimeout(() => {
          console.log("hello");
        }, 3000);
        console.log(response.data);
        response.data.user
          ? setCookies(response.data)
          : setError(response.data.message);
      })
      .catch((error) => {
        showError();
        setError(
          error?.response?.data?.message ||
            error?.message ||
            "Invalid credentials"
        );
      });
  };

  return (
    <>
      <form
        className="w-full max-w-[400px] p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col gap-6 text-[var(--text-primary)]"
        onSubmit={SubmitChange}
        method="post"
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-[length:var(--text-lg)] font-semibold text-[var(--text-primary)]">
            Sign in
          </h1>
          <p className="text-[length:var(--text-sm)] font-normal text-[var(--text-secondary)]">
            Enter your username and password to continue
          </p>
        </div>

        {Error && (
          <p
            role="alert"
            className="px-3 py-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--semantic-danger)] text-[length:var(--text-sm)] font-normal text-[var(--semantic-danger)]"
          >
            {String(Error)}
          </p>
        )}

        <div className="flex flex-col gap-4">
          <div className="w-full flex flex-col gap-2">
            <label
              htmlFor="login-username"
              className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]"
            >
              Username{" "}
              {!username && (
                <span className="text-[var(--semantic-danger)]">*</span>
              )}
            </label>
            <input
              id="login-username"
              className="w-full px-3 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              value={username}
              type="text"
              autoComplete="username"
              onChange={changeUsername}
            />
          </div>

          <div className="w-full flex flex-col gap-2">
            <label
              htmlFor="login-password"
              className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]"
            >
              Password{" "}
              {!password && (
                <span className="text-[var(--semantic-danger)]">*</span>
              )}
            </label>
            <input
              id="login-password"
              className="w-full px-3 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              value={password}
              type="password"
              autoComplete="current-password"
              onChange={changePassword}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <button
            className="w-full px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-[length:var(--text-base)] font-medium transition-colors"
            type="submit"
          >
            Sign in
          </button>

          <button
            type="button"
            onClick={changeState}
            className="w-full text-left text-[length:var(--text-sm)] font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {isLogin ? (
              <>
                Need an account?{" "}
                <span className="text-[var(--accent)] font-medium">
                  Create one
                </span>
              </>
            ) : (
              "Already have an account?"
            )}
          </button>
        </div>
      </form>
      <ToastContainer position="top-right" theme="dark" />
    </>
  );
};

export default Login;
