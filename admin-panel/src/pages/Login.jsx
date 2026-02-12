import { useContext, useState } from "react";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaShieldAlt, FaSignInAlt, FaLock } from "react-icons/fa";
import { useEffect } from "react";


function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    username.trim();
    
    await login(username, password);
    navigate("/dashboard");
  };
  useEffect(() => {
  if (localStorage.getItem("token")) {
    navigate("/dashboard");
  }
}, []);


  return (
    <div className="login-page">
      <div className="login-container">

        {/* Logo */}
        <div className="login-logo">
          <FaShieldAlt />
        </div>

        <h2 className="login-brand">AdminPro</h2>
        <p className="login-subtitle">Secure Dashboard Access</p>

        {/* Card */}
        <div className="login-card">
          <div className="login-card-header">
            ✨ Welcome Back
          </div>

          <p className="login-card-subtext">
            Enter your credentials to access your account
          </p>

          <form onSubmit={submit}>
            <label>Username</label>
            <input
              className="form-control login-input"
              placeholder="Enter your username"
              onChange={(e) => setUsername(e.target.value)}
            />

            <label className="mt-3">Password</label>
            <input
              type="password"
              className="form-control login-input"
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="login-btn mt-4">
              <FaSignInAlt /> Sign In
            </button>
          </form>

          {/* Demo credentials */}
          <div className="demo-box mt-4">
            <FaLock />
            <div>
              <strong>Demo credentials:</strong>
              <div>
                Username: <span>emilys</span> |
                Password: <span>emilyspass</span>
              </div>
            </div>
          </div>
        </div>

        <p className="login-footer">
          Protected by enterprise-grade security
        </p>
      </div>
    </div>
  );
}

export default Login;
