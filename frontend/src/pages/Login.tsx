
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HeartPulse,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Backend login API will be connected here later.
    console.log({ email, password, role });

    alert("Login UI is working! Backend integration is pending.");
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="brand">
          <div className="brand-icon">
            <HeartPulse size={28} />
          </div>
          <span>Care<span className="brand-highlight">Connect</span></span>
        </div>

        <div className="left-content">
          <span className="welcome-tag">YOUR HEALTH, OUR PRIORITY</span>
          <h1>
            Better healthcare
            <br />
            starts with <span>better care.</span>
          </h1>
          <p>
            Manage appointments, connect with doctors, and take control
            of your healthcare journey with CareConnect.
          </p>

          <div className="feature-list">
            <div>
              <ShieldCheck size={20} />
              <span>Secure patient information</span>
            </div>
            <div>
              <HeartPulse size={20} />
              <span>Easy appointment management</span>
            </div>
          </div>
        </div>

        <p className="left-footer">
          © 2026 CareConnect. All rights reserved.
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="mobile-brand">
            <HeartPulse size={27} />
            <span>CareConnect</span>
          </div>

          <div className="form-heading">
            <span className="form-tag">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <div className="input-wrapper">
                <Mail size={19} />
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="role">Login as</label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="form-group">
              <div className="label-row">
                <label htmlFor="password">Password</label>
                <a href="#forgot-password" className="forgot-link">
                  Forgot password?
                </a>
              </div>

              <div className="input-wrapper">
                <Lock size={19} />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button type="submit" className="primary-btn">
              Sign In <ArrowRight size={19} />
            </button>
          </form>

          <div className="auth-switch">
            Don't have an account?
            <Link to="/signup"> Create account</Link>
          </div>

          <div className="secure-note">
            <ShieldCheck size={16} />
            Your information is protected and secure.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
