import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";

axios.defaults.withCredentials = true;

const Signup = ({ isLogin, changeState }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [Error, setError] = useState("");
  const navigate = useNavigate();

  const changeUsername = (e) => {
    setUsername(e.target.value);
  };
  const changePassword = (e) => {
    setPassword(e.target.value);
  };
  const changeEmail = (e) => {
    setEmail(e.target.value);
  };
  const setCookies = (data) => {
    Cookies.set("userId", data.user_id);
    Cookies.set("userName", username);
    navigate("/home");
  };
  const SubmitChange = (e) => {
    e.preventDefault();
    setError("");
    axios
      .post("http://localhost:4000/api/user/register", {
        username: username,
        email: email,
        password: password,
        headers: {
          Authorization: `Bearer ${Cookies.get("token")}`,
        },
      })
      .then((response) => {
        console.log(response.data);
        response.data.success
          ? setCookies(response.data)
          : setError(response.data.error);
      })
      .catch((error) => {
        setError(
          error?.response?.data?.message ||
            error?.message ||
            "Registration failed"
        );
      });
  };

  return (
    <form
      className="w-full max-w-[400px] p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col gap-6 text-[var(--text-primary)]"
      action=""
      onSubmit={SubmitChange}
      method="post"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-[length:var(--text-lg)] font-semibold text-[var(--text-primary)]">
          Create an account
        </h1>
        <p className="text-[length:var(--text-sm)] font-normal text-[var(--text-secondary)]">
          Enter your details to get started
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
            htmlFor="signup-username"
            className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]"
          >
            Username{" "}
            {!username && (
              <span className="text-[var(--semantic-danger)]">*</span>
            )}
          </label>
          <input
            id="signup-username"
            className="w-full px-3 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            value={username}
            type="text"
            autoComplete="username"
            onChange={changeUsername}
          />
        </div>

        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="signup-email"
            className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]"
          >
            Email{" "}
            {!email && <span className="text-[var(--semantic-danger)]">*</span>}
          </label>
          <input
            id="signup-email"
            className="w-full px-3 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            value={email}
            type="email"
            autoComplete="email"
            onChange={changeEmail}
          />
        </div>

        <div className="w-full flex flex-col gap-2">
          <label
            htmlFor="signup-password"
            className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]"
          >
            Password{" "}
            {!password && (
              <span className="text-[var(--semantic-danger)]">*</span>
            )}
          </label>
          <input
            id="signup-password"
            className="w-full px-3 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            value={password}
            type="password"
            autoComplete="new-password"
            onChange={changePassword}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <button
          className="w-full px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-[length:var(--text-base)] font-medium transition-colors"
          type="submit"
        >
          Continue
        </button>

        <p className="text-[length:var(--text-xs)] font-normal text-[var(--text-muted)] leading-relaxed">
          By registering, you agree to the{" "}
          <span className="text-[var(--text-secondary)]">Terms of Service</span>{" "}
          and{" "}
          <span className="text-[var(--text-secondary)]">Privacy Policy</span>.
        </p>

        <button
          type="button"
          onClick={changeState}
          className="w-full text-left text-[length:var(--text-sm)] font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          {isLogin ? (
            "Create an account"
          ) : (
            <>
              Already have an account?{" "}
              <span className="text-[var(--accent)] font-medium">Sign in</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default Signup;
