import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import useNavigate

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate(); // ✅ initialize navigator

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "sameer" && password === "1234") {
      setMessage("");
      navigate("/home"); // ✅ redirect to /home
    } else {
      setMessage("Invalid credentials.");
    }
  };

  const styles = {
    body: {
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f5f5f5",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      margin: 0,
    },
    container: {
      backgroundColor: "white",
      padding: "2em",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
      width: "300px",
      textAlign: "center",
    },
    input: {
      width: "100%",
      marginTop: "1em",
      padding: "0.8em",
      border: "1px solid #ccc",
      borderRadius: "5px",
    },
    button: {
      width: "100%",
      marginTop: "1em",
      padding: "0.8em",
      backgroundColor: "#4caf50",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
    message: {
      marginTop: "1em",
    },
    success: {
      color: "green",
    },
    error: {
      color: "red",
    },
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
        {message && (
          <p
            style={{
              ...styles.message,
              ...(message === "Login successful!"
                ? styles.success
                : styles.error),
            }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;
