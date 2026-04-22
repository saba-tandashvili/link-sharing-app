import { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import mainLogo from "../assets/images/logo-devlinks-large.svg";
import Logosmall from "../assets/images/logo-devlinks-small.svg"
import Preview from "../assets/images/icon-preview-header.svg"
import phoneMockup from "../assets/images/illustration-phone-mockup.svg";
import emptyImg from "../assets/images/illustration-empty.svg";
import linkSvg from "../assets/images/icon-link.svg";
import profileSvg from "../assets/images/icon-profile-details-header.svg";
import githubIcon from "../assets/images/icon-github.svg";
import youtubeIcon from "../assets/images/icon-youtube.svg";
import linkedinIcon from "../assets/images/icon-linkedin.svg";
import facebookIcon from "../assets/images/icon-facebook.svg";
import codepenIcon from "../assets/images/icon-codepen.svg";
import codewarsIcon from "../assets/images/icon-codewars.svg";
import freecodecampIcon from "../assets/images/icon-freecodecamp.svg";
import gitlabIcon from "../assets/images/icon-gitlab.svg";
import hashnodeIcon from "../assets/images/icon-hashnode.svg";
import twitchIcon from "../assets/images/icon-twitch.svg";
import twitterIcon from "../assets/images/icon-twitter.svg";

import "./second.css";

const iconMap: Record<string, string> = {
  GitHub: githubIcon,
  YouTube: youtubeIcon,
  LinkedIn: linkedinIcon,
  Facebook: facebookIcon,
  CodePen: codepenIcon,
  CodeWars: codewarsIcon,
  FreeCodeCamp: freecodecampIcon,
  GitLab: gitlabIcon,
  Hashnode: hashnodeIcon,
  Twitch: twitchIcon,
  Twitter: twitterIcon,
};

export default function SocialLinks() {
  const navigate = useNavigate();
  const {
    links: items,
    setLinks: setItems,
    profileData,
  }: any = useOutletContext();

  const [invalidIds, setInvalidIds] = useState<number[]>([]);
  const [width, setWidth] = useState(window.innerWidth)

  const createLink = () => {
    if (items.length >= 5) return;

    const newItem = {
      id: Date.now(),
      platform: "GitHub",
      url: "",
    };

    setItems([...items, newItem]);
  };

  const deleteLink = (id: number) => {
    setItems(items.filter((el: any) => el.id !== id));
    setInvalidIds(invalidIds.filter((x) => x !== id));
  };

  const changeLink = (idx: number, key: string, val: string) => {
    const clone = [...items];
    clone[idx][key] = val;
    setItems(clone);

    if (key === "url" && val.trim() !== "") {
      setInvalidIds((prev) => prev.filter((x) => x !== clone[idx].id));
    }
  };

  const validateAll = () => {
    const bad: number[] = [];

    for (const l of items) {
      if (!l.url.trim()) {
        bad.push(l.id);
      }
    }

    setInvalidIds(bad);
  };

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
      
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [width]);

  return (
    <div className="links-page">
      <header className="navbar">
        <img src={width < 770 ? Logosmall : mainLogo} className="nav-logo" />

        <nav className="nav-buttons">
          <button className="nav-btn active">
            <img src={linkSvg} />
            <span className="nav-text">Links</span>
          </button>

          <button className="nav-btn" onClick={() => navigate("/profile")}>
            <img src={profileSvg} />
            <span className="nav-text">Profile Details</span>
          </button>
        </nav>

        <button className="preview-btn" onClick={() => navigate("/preview")}>
          {width < 770 ? <img src={Preview} alt="" /> : "Preview"}
        </button>
      </header>

      <main className="links-main-content">
        {/* LEFT SIDE */}
        <section className="preview-column">
          <div className="phone-wrapper">
            <img src={phoneMockup} className="phone-mockup" />

            <div className="phone-profile-preview">
              <div className="avatar-container">
                {profileData.image && (
                  <img src={profileData.image} className="preview-avatar" />
                )}
              </div>

              <div className="preview-text-content">
                <h2 className="preview-name">
                  {profileData.firstName || profileData.lastName
                    ? `${profileData.firstName} ${profileData.lastName}`
                    : ""}
                </h2>

                <p className="preview-email">{profileData.email || ""}</p>
              </div>
            </div>

            <div className="phone-link-list">
              {items.map((l: any) => {
                const cls = l.platform
                  .toLowerCase()
                  .replace(/\s/g, "")
                  .replace(".", "");

                return (
                  <div key={l.id} className={`phone-link-pill pill-${cls}`}>
                    <div className="pill-content">
                      <img src={iconMap[l.platform]} className="pill-icon" />
                      <span>{l.platform}</span>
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
              <h1>Customize your links</h1>
              <p>Manage your links below and share them anywhere you want.</p>
            </div>

            <button className="add-link-btn" onClick={createLink}>
              + Add new link
            </button>

            {items.length === 0 ? (
              <div className="empty-state">
                <img src={emptyImg} />
                <h2>Let’s get you started</h2>
                <p>
                  Add your first link to begin. You can reorder and edit them
                  anytime.
                </p>
              </div>
            ) : (
              <div className="links-list">
                {items.map((l: any, i: number) => {
                  const isInvalid = invalidIds.includes(l.id);

                  return (
                    <div key={l.id} className="link-card">
                      <div className="card-header">
                        <div className="drag-handle">
                          <span className="handle-icon">::</span>
                          <h3>Link #{i + 1}</h3>
                        </div>

                        <button
                          className="remove-btn"
                          onClick={() => deleteLink(l.id)}
                        >
                          Remove
                        </button>
                      </div>

                      <div className="field-group">
                        <label>Platform</label>
                        <div className="input-field">
                          <img
                            src={iconMap[l.platform]}
                            className="input-icon"
                          />
                          <select
                            value={l.platform}
                            onChange={(e) =>
                              changeLink(i, "platform", e.target.value)
                            }
                          >
                            {Object.keys(iconMap).map((name) => (
                              <option key={name} value={name}>
                                {name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="field-group">
                        <label>Link</label>
                        <div
                          className={`input-field ${isInvalid ? "error" : ""}`}
                        >
                          <img src={linkSvg} className="input-icon" />
                          <input
                            type="text"
                            placeholder="https://your-link.com/username"
                            value={l.url}
                            onChange={(e) =>
                              changeLink(i, "url", e.target.value)
                            }
                          />
                          {isInvalid && (
                            <span className="error-text">Can't be empty</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <footer className="sticky-footer">
            <button
              className="save-btn"
              onClick={validateAll}
              disabled={items.length === 0}
            >
              Save
            </button>
          </footer>
        </section>
      </main>
    </div>
  );
}
