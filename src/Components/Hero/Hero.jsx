import React from "react";
import styles from "./Hero.module.css";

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

export default function Hero() {
    return (
        <header id="hero" className={styles.hero} aria-label="Hero">
            <div className={styles.sky} aria-hidden="true" />
            <div className={styles.content}>
                <img
                    className={styles.portrait}
                    src="/imgs/portrait-440.webp"
                    srcSet="/imgs/portrait-220.webp 220w, /imgs/portrait-440.webp 440w, /imgs/portrait-660.webp 660w"
                    sizes="(max-width: 768px) 112px, 200px"
                    alt="Portrait of Joshua Rizek"
                />
                <h1 className={styles.name}>Joshua Rizek</h1>
                <p className={styles.roles}>
                    <span>Full-Stack Engineer</span> <span>DevOps Engineer</span> <span>Consultant</span>
                </p>
                <p className={styles.intro}>
                    I build responsive front ends and the automated CI/CD workflows that ship them.
                </p>
                <p className={styles.facts}>
                    <span>5+ years experience</span> <span>Certified Scrum Master</span> <span>Secret clearance</span>
                </p>

                <div className={styles.actions}>
                    <a href="#projects" className={styles.projectLink}>
                        Now building <strong>TriptAi</strong> <span aria-hidden="true">↓</span>
                    </a>
                    <a href="/resume/Joshua_Rizek_Resume.pdf" download="Joshua_Rizek_Resume.pdf" className={styles.resumeLink}>
                        Resume
                    </a>
                </div>

                <div className={styles.icons}>
                    {LINKS.map(([key, label, href]) => (
                        <a
                            key={key}
                            href={href}
                            aria-label={label}
                            title={label}
                            {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[key]} /></svg>
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
}
