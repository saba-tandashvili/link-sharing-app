import { useRef } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

import brand from "../assets/images/logo-devlinks-large.svg";
import device from "../assets/images/illustration-phone-mockup.svg";
import linkSvg from "../assets/images/icon-link.svg";
import profileSvg from "../assets/images/icon-profile-details-header.svg";
import uploadIcon from "../assets/images/icon-upload-image.svg";

import github from "../assets/images/icon-github.svg";
import youtube from "../assets/images/icon-youtube.svg";
import linkedin from "../assets/images/icon-linkedin.svg";
import facebook from "../assets/images/icon-facebook.svg";
import codepen from "../assets/images/icon-codepen.svg";
import codewars from "../assets/images/icon-codewars.svg";
import freecodecamp from "../assets/images/icon-freecodecamp.svg";
import gitlab from "../assets/images/icon-gitlab.svg";
import hashnode from "../assets/images/icon-hashnode.svg";
import twitch from "../assets/images/icon-twitch.svg";
import twitter from "../assets/images/icon-twitter.svg";

import "./second.css";

const iconSet: Record<string, string> = {
  GitHub: github,
  YouTube: youtube,
  LinkedIn: linkedin,
  Facebook: facebook,
  CodePen: codepen,
  CodeWars: codewars,
  FreeCodeCamp: freecodecamp,
  GitLab: gitlab,
  Hashnode: hashnode,
  Twitch: twitch,
  Twitter: twitter,
};

export default function UserProfile() {
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const { profileData: user, setProfileData: setUser, links }: any =
    useOutletContext();

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    const reader = new FileReader();
    reader.onload = () => {
      setUser({ ...user, image: reader.result as string });
    };
    reader.readAsDataURL(selected);
  };

  const onInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  return (
    <div className="profile-page">
      <header className="navbar">
        <img src={brand} className="nav-logo" />

        <nav className="nav-buttons">
          <button className="nav-btn" onClick={() => navigate("/links")}>
            <img src={linkSvg} />
            <span className="nav-text">Links</span>
          </button>

          <button className="nav-btn active">
            <img src={profileSvg} />
            <span className="nav-text">Profile Details</span>
          </button>
        </nav>

        <button
          className="preview-btn"
          onClick={() => navigate("/preview")}
        >
          Preview
        </button>
      </header>

      <main className="profile-main-content">
        {/* LEFT SIDE */}
        <section className="preview-column">
          <div className="phone-wrapper">
            <img src={device} className="phone-mockup" />

            <div className="phone-profile-preview">
              <div className="avatar-container">
                {user.image && (
                  <img src={user.image} className="preview-avatar" />
                )}
              </div>

              <div className="preview-text-content">
                <h2 className="preview-name">
                  {user.firstName || user.lastName
                    ? `${user.firstName} ${user.lastName}`
                    : ""}
                </h2>

                <p className="preview-email">
                  {user.email || ""}
                </p>
              </div>
            </div>

            <div className="phone-link-list">
              {links.map((item: any) => {
                const cls = item.platform
                  .toLowerCase()
                  .replace(/\s/g, "")
                  .replace(".", "");

                return (
                  <div key={item.id} className={`phone-link-pill pill-${cls}`}>
                    <div className="pill-content">
                      <img
                        src={iconSet[item.platform]}
                        className="pill-icon"
                      />
                      <span>{item.platform}</span>
                    </div>
                    <span className="arrow">→</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="customize-column">
          <div className="content-scroll">
            <div className="header-text">
              <h1>Profile Details</h1>
              <p>Add your personal info to customize your profile.</p>
            </div>

            <div className="upload-section">
              <p className="upload-label">Profile picture</p>

              <div
                className="image-upload-box"
                onClick={() => fileRef.current?.click()}
                style={{
                  backgroundImage: user.image
                    ? `url(${user.image})`
                    : "none",
                }}
              >
                <div
                  className={`upload-overlay ${
                    user.image ? "has-image" : ""
                  }`}
                >
                  <img src={uploadIcon} />
                  <span>
                    {user.image ? "Change Image" : "+ Upload Image"}
                  </span>
                </div>

                <input
                  type="file"
                  ref={fileRef}
                  onChange={onFileSelect}
                  accept="image/png, image/jpeg"
                  hidden
                />
              </div>

              <p className="upload-hint">
                Image must be below 1024x1024px. PNG or JPG only.
              </p>
            </div>

            <div className="form-section">
              <div className="form-group">
                <label>First name*</label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="e.g. John"
                  value={user.firstName}
                  onChange={onInput}
                />
              </div>

              <div className="form-group">
                <label>Last name*</label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="e.g. Appleseed"
                  value={user.lastName}
                  onChange={onInput}
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="e.g. email@example.com"
                  value={user.email}
                  onChange={onInput}
                />
              </div>
            </div>
          </div>

          <footer className="sticky-footer">
            <button className="save-btn">Save</button>
          </footer>
        </section>
      </main>
    </div>
  );
}