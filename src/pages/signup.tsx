import { useState } from "react";
import { useNavigate } from "react-router-dom";

import brandLogo from "../assets/images/logo-devlinks-large.svg";
import mailIcon from "../assets/images/icon-email.svg";
import lockIcon from "../assets/images/icon-password.svg";

import "./login.css";

export default function Register() {
  const router = useNavigate();

  const [emailErr, setEmailErr] = useState(false);
  const [passErr, setPassErr] = useState(false);
  const [confirmErr, setConfirmErr] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();

    const emailInvalid = email.trim() === "";
    const passwordInvalid = password.length < 8;
    const confirmInvalid =
      confirmPass.trim() === "" || confirmPass !== password;

    setEmailErr(emailInvalid);
    setPassErr(passwordInvalid);
    setConfirmErr(confirmInvalid);

    if (!emailInvalid && !passwordInvalid && !confirmInvalid) {
      router("/links");
    }
  };

  const onEmailChange = (val: string) => {
    setEmail(val);
    if (emailErr) setEmailErr(false);
  };

  const onPasswordChange = (val: string) => {
    setPassword(val);
    if (passErr) setPassErr(false);
  };

  const onConfirmChange = (val: string) => {
    setConfirmPass(val);
    if (confirmErr) setConfirmErr(false);
  };

  return (
    <div className="login-container">
      <div className="logo-section">
        <img src={brandLogo} alt="logo" />
      </div>

      <div className="login-card">
        <div className="top-section">
          <h1>Create account</h1>
          <p>Start building your profile and sharing your links.</p>
        </div>

        <form className="login-form" onSubmit={submitHandler}>
          {/* EMAIL */}
          <div className="input-group">
            <div className="label-row">
              <p className={`input-label ${emailErr ? "error-text" : ""}`}>
                Email address
              </p>
              {emailErr && (
                <span className="error-message">Can't be empty</span>
              )}
            </div>

            <div
              className={`input-with-icon ${emailErr ? "error-border" : ""}`}
            >
              <img src={mailIcon} alt="" />
              <input
                type="text"
                placeholder="e.g. alex@email.com"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="input-group">
            <div className="label-row">
              <p className={`input-label ${passErr ? "error-text" : ""}`}>
                Create Password
              </p>
              {passErr && (
                <span className="error-message">
                  {password.length === 0
                    ? "Can't be empty"
                    : "Please check again"}
                </span>
              )}
            </div>

            <div className={`input-with-icon ${passErr ? "error-border" : ""}`}>
              <img src={lockIcon} alt="" />
              <input
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
              />
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="input-group">
            <div className="label-row">
              <p className={`input-label ${confirmErr ? "error-text" : ""}`}>
                Confirm Password
              </p>
              {confirmErr && (
                <span className="error-message">
                  {confirmPass === ""
                    ? "Can't be empty"
                    : "Passwords must match"}
                </span>
              )}
            </div>

            <div
              className={`input-with-icon ${confirmErr ? "error-border" : ""}`}
            >
              <img src={lockIcon} alt="" />
              <input
                type="password"
                placeholder="At least 8 characters"
                value={confirmPass}
                onChange={(e) => onConfirmChange(e.target.value)}
              />
            </div>

            <p className="info">Password must contain at least 8 characters</p>
          </div>

          <button type="submit" className="login-button">
            Create a new account
          </button>
        </form>

        <p className="signup-footer">
          Already have an account?{" "}
          <span
            className="create-account-link"
            onClick={() => router("/Login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
