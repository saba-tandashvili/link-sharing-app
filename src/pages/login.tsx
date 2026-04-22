import { useState } from "react";
import { useNavigate } from "react-router-dom";
import brandLogo from "../assets/images/logo-devlinks-large.svg";
import mailIcon from "../assets/images/icon-email.svg";
import lockIcon from "../assets/images/icon-password.svg";
import "./login.css";

export default function SignIn() {
  const router = useNavigate();

  const [emailError, setEmailError] = useState(false);
  const [passError, setPassError] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitForm = (event: React.FormEvent) => {
    event.preventDefault();

    const emailInvalid = email.trim() === "";
    const passInvalid = password.length < 8;

    setEmailError(emailInvalid);
    setPassError(passInvalid);

    if (!emailInvalid && !passInvalid) {
      router("/links");
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (emailError) setEmailError(false);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (passError) setPassError(false);
  };

  return (
    <div className="login-container">
      <div className="logo-section">
        <img src={brandLogo} alt="logo" />
      </div>

      <div className="login-card">
        <div className="top-section">
          <h1>Login</h1>
          <p>Enter your details to access your account</p>
        </div>

        <form className="login-form" onSubmit={submitForm}>
          <div className="input-group">
            <div className="label-row">
              <p className={`input-label ${emailError ? "error-text" : ""}`}>
                Email address
              </p>
              {emailError && (
                <span className="error-message">Can't be empty</span>
              )}
            </div>

            <div
              className={`input-with-icon ${emailError ? "error-border" : ""}`}
            >
              <img src={mailIcon} alt="" />
              <input
                type="text"
                placeholder="e.g. alex@email.com"
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <div className="label-row">
              <p className={`input-label ${passError ? "error-text" : ""}`}>
                Password
              </p>
              {passError && (
                <span className="error-message">
                  {password.length === 0
                    ? "Can't be empty"
                    : "Please check again"}
                </span>
              )}
            </div>

            <div
              className={`input-with-icon ${passError ? "error-border" : ""}`}
            >
              <img src={lockIcon} alt="" />
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="login-button">
            Sign in
          </button>
        </form>

        <p className="signup-footer">
          Don’t have an account?{" "}
          <span
            className="create-account-link"
            onClick={() => router("/Sign-Up")}
          >
            Create account
          </span>
        </p>
      </div>
    </div>
  );
}
