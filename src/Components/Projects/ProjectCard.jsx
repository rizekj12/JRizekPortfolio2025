import React from "react";
import styles from "./Projects.module.css";

export default function ProjectCard({ project: p }) {
    return (
        <article className={styles.card}>
            <p className={styles.tags}>{p.tags.join(" · ")}</p>
            <h3 className={styles.name}>{p.title}</h3>
            <p className={styles.description}>{p.description}</p>

            <ul role="list" className={styles.tech} aria-label="Built with">
                {p.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>

            {(p.live || p.repo) && (
                <div className={styles.links}>
                    {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title}: live site`}>Live site</a>
                    )}
                    {p.repo && (
                        <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title}: code`}>Code</a>
                    )}
                </div>
            )}
        </article>
    );
}
