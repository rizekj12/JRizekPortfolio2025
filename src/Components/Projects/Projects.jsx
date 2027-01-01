import React, { useEffect, useRef, useState } from "react";
import styles from "./Projects.module.css";
import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "../../data/projects";

const FEATURED = PROJECTS.filter((p) => p.featured);
const OTHERS = PROJECTS.filter((p) => !p.featured);

export default function Projects() {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const io = new IntersectionObserver((entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            setVisible(true);
            io.disconnect();
        }, { threshold: 0.1 });
        if (ref.current) io.observe(ref.current);
        return () => io.disconnect();
    }, []);

    return (
        <section id="projects" data-theme="light" ref={ref} className={`${styles.section} ${visible ? styles.inView : ""}`} aria-labelledby="projects-title">
            <div className={styles.inner}>
                <h2 id="projects-title" className={`${styles.title} gradient-text`}>Projects</h2>

                <ul role="list" className={styles.grid}>
                    {FEATURED.map((p) => <FeaturedProject key={p.id} project={p} />)}
                    {OTHERS.map((p) => (
                        <li key={p.id} className={`${styles.item} ${OTHERS.length === 1 ? styles.alone : ""}`}>
                            <ProjectCard project={p} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
