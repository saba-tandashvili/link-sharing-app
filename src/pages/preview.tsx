import { useNavigate, useOutletContext } from "react-router-dom";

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

import "./preview.css";

const icons: Record<string, string> = {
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

export default function PreviewPage() {
  const router = useNavigate();
  const { links: list, profileData }: any = useOutletContext();

  const fullName =
    profileData.firstName || profileData.lastName
      ? `${profileData.firstName} ${profileData.lastName}`
      : "Your Name";

  const emailText = profileData.email || "your.email@example.com";

  return (
    <div className="preview-container">
      <div className="preview-header-area">
        <nav className="preview-nav">
          <button
            className="nav-btn-editor"
            onClick={() => router("/links")}
          >
            Back to Editor
          </button>

          <button className="nav-btn-share">
            Share Link
          </button>
        </nav>
      </div>

      <div className="preview-content">
        <div className="preview-profile-card">
          <div className="profile-top">
            <div className="profile-img-frame">
              {profileData.image ? (
                <img src={profileData.image} className="profile-img" />
              ) : (
                <div className="profile-img-fallback" />
              )}
            </div>

            <h1 className="user-name">{fullName}</h1>
            <p className="user-email">{emailText}</p>
          </div>

          <div className="preview-links">
            {list.map((item: any) => {
              const className = item.platform
                .toLowerCase()
                .replace(/\s/g, "")
                .replace(".", "");

              return (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`link-pill pill-${className}`}
                >
                  <div className="pill-content">
                    <img
                      src={icons[item.platform]}
                      className="pill-icon"
                    />
                    <span>{item.platform}</span>
                  </div>

                  <span className="pill-arrow">→</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}