import React, { useEffect, useState, useRef } from "react";
import styles from "./SideNav.module.css";
import { PROJECTS } from "../../data/projects";

const SECTIONS = [
    { id: "hero", label: "Intro" },
    { id: "about", label: "About Me" },
    ...(PROJECTS.length > 0 ? [{ id: "projects", label: "Projects" }] : []),
    { id: "tech", label: "Tech Stack" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact Me" },
];

// Shown instead of the label on narrow screens, so every entry fits.
const SHORT_LABELS = { about: "About", tech: "Tech", contact: "Contact" };

export default function SideNav() {
    const [active, setActive] = useState(SECTIONS[0].id);
    const clickingRef = useRef(false);
    const unlockTimer = useRef(null);
    const updateRef = useRef(null);

    useEffect(() => {
        // The active section is the last one whose top has passed a line a bit
        // above mid-screen; at the very bottom of the page it is the last one.
        const update = () => {
            if (clickingRef.current) return;
            const els = SECTIONS.map(s => document.getElementById(s.id)).filter(Boolean);
            if (!els.length) return;
            const line = window.innerHeight * 0.4;
            const atEnd =
                window.scrollY > 0 &&
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            const current = atEnd
                ? els[els.length - 1]
                : els.filter(el => el.getBoundingClientRect().top <= line).pop() ?? els[0];
            setActive(current.id);
        };
        updateRef.current = update;

        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);

        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
            if (unlockTimer.current) clearTimeout(unlockTimer.current);
        };
    }, []);

    const handleClick = (id) => {
        const el = document.getElementById(id);
        if (!el) return;

        setActive(id);                     // instant visual feedback
        clickingRef.current = true;        // don’t let scroll tracking override meanwhile
        if (unlockTimer.current) clearTimeout(unlockTimer.current);

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });

        unlockTimer.current = setTimeout(() => {
            clickingRef.current = false;
            updateRef.current?.();
        }, 900);
    };

    return (
        <nav className={styles.sideNav} aria-label="Section navigation">
            <div className={styles.surface}>
                <ul className={styles.list}>
                    {SECTIONS.map(({ id, label }) => {
                        const isActive = active === id;
                        return (
                            <li key={id} className={styles.item}>
                                <button
                                    className={`${styles.labelBtn} ${isActive ? styles.activeLabel : ""}`}
                                    aria-label={label}
                                    aria-current={isActive ? "true" : "false"}
                                    onClick={() => handleClick(id)}
                                >
                                    <span className={styles.full}>{label}</span>
                                    <span className={styles.short}>{SHORT_LABELS[id] ?? label}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
}
