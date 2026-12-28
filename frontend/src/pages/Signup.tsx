import { useState } from "react";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.role) {
      alert("Please select a role!");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log(formData);

    alert("Registration UI is working! Backend integration is pending.");
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="brand">
          <div className="brand-icon">
            <HeartPulse size={28} />
          </div>
          <span>
            Care<span className="brand-highlight">Connect</span>
          </span>
        </div>

        <div className="left-content">
          <span className="welcome-tag">JOIN OUR HEALTHCARE COMMUNITY</span>

          <h1>
            Your health journey
            <br />
            begins <span>with us.</span>
          </h1>

          <p>
            Create your account and enjoy convenient access to doctors,
            appointments, and your healthcare journey.
          </p>

          <div className="feature-list">
            <div>
              <ShieldCheck size={20} />
              <span>Private and secure registration</span>
            </div>

            <div>
              <HeartPulse size={20} />
              <span>Simple appointment management</span>
            </div>
          </div>
        </div>

        <p className="left-footer">© 2026 CareConnect. All rights reserved.</p>
      </div>

      <div className="auth-right">
        <div className="auth-card signup-card">
          <div className="mobile-brand">
            <HeartPulse size={27} />
            <span>CareConnect</span>
          </div>

          <div className="form-heading">
            <span className="form-tag">GET STARTED</span>
            <h2>Create your account</h2>
            <p>Enter your details to create an account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="fullName">Full name</label>

              <div className="input-wrapper">
                <User size={19} />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">Email address</label>

              <div className="input-wrapper">
                <Mail size={19} />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div className="form-group">
              <label htmlFor="phone">Phone number</label>

              <div className="input-wrapper">
                <Phone size={19} />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Role */}
            <div className="form-group">
              <label htmlFor="role">Select role</label>

              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select your role
                </option>

                <option value="admin">Admin</option>
                <option value="doctor">Doctor</option>
                <option value="patient">Patient</option>
              </select>
            </div>

            {/* Password */}
            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="input-wrapper">
                <Lock size={19} />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm password</label>

              <div className="input-wrapper">
                <Lock size={19} />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="primary-btn">
              Create Account <ArrowRight size={19} />
            </button>
          </form>

          <div className="auth-switch">
            Already have an account?
            <Link to="/login"> Sign in</Link>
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

export default Signup;
