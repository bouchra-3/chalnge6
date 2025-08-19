import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    
    if (email.trim() === "" || password.trim() === "") {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    
    dispatch(login({ email }));
    navigate("/feed");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2 className="login-title">Se connecter</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Adresse Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="login-input"
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
          />
          <button type="submit" className="login-btn">
            Connexion
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
