import React, { useEffect, useRef, useState } from "react";
import styles from "./AboutMe.module.css";

export default function AboutMe() {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Not a ratio threshold: on phones a section can be too tall to ever reach one.
        const io = new IntersectionObserver((entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            setVisible(true);
            io.disconnect();
        }, { rootMargin: "0px 0px -15% 0px" });
        if (ref.current) io.observe(ref.current);
        return () => io.disconnect();
    }, []);

    return (
        <section id="about" data-theme="light" ref={ref} className={`${styles.about} ${visible ? styles.visible : ""}`} aria-label="About Joshua Rizek">
            <div className={styles.inner}>
                <img
                    className={styles.photo}
                    src="/imgs/about-japan.webp"
                    width="1000"
                    height="1500"
                    alt="Josh at a vending machine in Japan"
                    loading="lazy"
                />
                <article className={styles.card}>
                    <h2 className="gradient-text">About Me</h2>
                    <p>Hey, I’m Josh! I’m an artist and problem solver who turned curiosity into a career in technology. My background in art and philosophy, plus over five years in software engineering, taught me to value creativity as much as precision. I specialize in front-end work, and I’ve also been a DevOps engineer, consultant and Scrum Master.</p>
                    <p>When I’m not coding, you’ll find me dancing salsa and bachata, practicing MMA, capturing photos or painting something new. I’ve explored nine countries so far, and I’m nowhere near done.</p>
                </article>
            </div>
        </section>
    );
}
