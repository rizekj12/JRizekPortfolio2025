import React, { useState } from "react";
import Hero from "../Components/Hero/Hero";
import "./options.css";

const ICONS = {
  "linkedin": "M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3.5 9h3v12h-3V9zm7 0h2.9v1.7h.04c.4-.8 1.4-1.7 2.9-1.7 3.1 0 3.7 2 3.7 4.6V21h-3v-6.1c0-1.5 0-3.3-2-3.3-2 0-2.3 1.6-2.3 3.2V21h-3V9z",
  "github": "M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.2.8-.6v-2c-3.4.8-4.1-1.6-4.1-1.6-.6-1.5-1.5-1.9-1.5-1.9-1.3-.9.1-.9.1-.9 1.4.1 2.1 1.5 2.1 1.5 1.2 2.1 3.2 1.5 4 .9.1-.9.5-1.5.9-1.8-2.7-.3-5.5-1.4-5.5-6.3 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.7.1-3.5 0 0 1.1-.3 3.6 1.3a12.4 12.4 0 016.6 0c2.5-1.6 3.6-1.3 3.6-1.3.7 1.8.2 3.2.1 3.5.8.9 1.3 2.1 1.3 3.5 0 4.9-2.9 6-5.6 6.3.5.4 1 1.3 1 2.7v4c0 .4.2.7.8.6A12 12 0 0012 .5z",
  "phone": "M6.6 10.8a15.6 15.6 0 006.6 6.6l2.2-2.2a1 1 0 011.1-.24 11.4 11.4 0 003.6.58 1 1 0 011 1v3.6a1 1 0 01-1 1A17.6 17.6 0 012 6a1 1 0 011-1h3.6a1 1 0 011 1 11.4 11.4 0 00.58 3.6 1 1 0 01-.24 1.1L6.6 10.8z",
  "email": "M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
};
const LINKS = [
  ["linkedin", "LinkedIn", "https://www.linkedin.com/in/joshua-rizek-1a6a28199/"],
  ["github", "GitHub", "https://github.com/rizekj12"],
  ["email", "Email joshuarizek@gmail.com", "mailto:joshuarizek@gmail.com"],
  ["phone", "Call +1 (203) 850-8658", "tel:+12038508658"],
];
const OPTIONS = [
  ["now", "Current"],
  ["a", "A. Skyline to the side"],
  ["b", "B. Open sky"],
  ["c", "C. Purple glow"],
  ["d", "D. Light"],
];

function CleanHero({ option }) {
  return (
    <header id="hero" className={`ho ho-${option}`}>
      <div className="ho-bg" aria-hidden="true" />
      <div className="ho-in">
        <img className="ho-face" src="/imgs/photoJosh.jpg" alt="Portrait of Joshua Rizek" />
        <div className="ho-text">
          <h1>Joshua Rizek</h1>
          <p className="ho-roles"><span>Front-End Developer</span> <span>DevOps Engineer</span> <span>Consultant</span></p>
          <p className="ho-intro">I build responsive front ends and the automated CI/CD workflows that ship them.</p>
          <p className="ho-facts"><span>5+ years experience</span> <span>Certified Scrum Master</span> <span>Secret clearance</span></p>
          <div className="ho-row">
            <a className="ho-main" href="#projects">Now building <strong>TriptAi</strong> <span aria-hidden="true">↓</span></a>
            <a className="ho-second" href="/resume/Joshua_Rizek_Resume.pdf">Resume</a>
          </div>
          <div className="ho-icons">
            {LINKS.map(([k, label, href]) => (
              <a key={k} href={href} aria-label={label} title={label}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[k]} /></svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default function HeroOptions() {
  const [option, setOption] = useState("b");
  return (
    <>
      <div className="ho-switch" role="group" aria-label="Hero option">
        {OPTIONS.map(([k, label]) => (
          <button key={k} data-k={k} aria-pressed={option === k} onClick={() => { setOption(k); window.scrollTo({ top: 0, behavior: "instant" }); }}>
            {k === "now" ? label : <><b>{label.slice(0, 1)}</b><span>{label.slice(1)}</span></>}
          </button>
        ))}
      </div>
      {option === "now" ? <Hero /> : <CleanHero key={option} option={option} />}
    </>
  );
}
