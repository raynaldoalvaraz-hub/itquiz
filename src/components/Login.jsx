import { useState } from "react";
import users from "../data/users.json";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = users.find(
      (item) =>
        item.username === username &&
        item.password === password
    );

    if (user) {
      localStorage.setItem("login", "true");
      onLogin();
    } else {
      setError("Username or Password is incorrect");
    }
  };

  return (
    <div className="login-page">

      <div className="football-bg">
        <div className="circle circle-one"></div>
        <div className="circle circle-two"></div>
        <div className="circle circle-three"></div>
      </div>

      <div className="login-card">

        <div className="login-logo">
          <div className="ball-icon">⚽</div>
          <h1>FOOT<span>BALL</span></h1>
        </div>

        <p className="login-subtitle">
          PLAYER PROFILE SYSTEM
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>USERNAME</label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>PASSWORD</label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className="login-error">
              ⚠ {error}
            </p>
          )}

          <button className="login-button" type="submit">
            LOGIN
            <span>→</span>
          </button>

        </form>

        <div className="login-footer">
          <span>⚡</span>
          Football Player Database
        </div>

      </div>
    </div>
  );
}

export default Login;