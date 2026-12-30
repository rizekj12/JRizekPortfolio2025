import React from "react";
import styles from "./Showcase.module.css";

// Wide card with pictures of the product beside the copy.
export default function Showcase({ project: p }) {
    return (
        <article className={`${styles.showcase} ${p.theme ? styles[p.theme] : ""}`}>
            <div className={styles.copy}>
                <h3 className={styles.name}>
                    {p.logo ? <img src={p.logo} alt={p.title} className={styles.logo} /> : p.title}
                </h3>
                <p className={styles.description}>{p.description}</p>
                {p.story && <p className={styles.detail}>{p.story}</p>}
                {p.detail && <p className={styles.detail}>{p.detail}</p>}

                <ul role="list" className={styles.tech} aria-label="Built with">
                    {p.tech.map((t) => <li key={t}>{t}</li>)}
                </ul>

                {(p.live || p.repo) && (
                    <div className={styles.links}>
                        {p.live && <a href={p.live} target="_blank" rel="noreferrer" className={styles.primary}>{p.liveLabel ?? `Visit ${p.title}`}</a>}
                        {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className={styles.secondary}>View the code</a>}
                    </div>
                )}
                {p.status && <p className={styles.status}>{p.status}</p>}
            </div>

            <div className={`${styles.shots} ${p.shots.inset ? "" : styles.single}`}>
                <img {...p.shots.main} className={styles.mainShot} loading="lazy" />
                {p.shots.inset && <img {...p.shots.inset} className={styles.insetShot} loading="lazy" />}
            </div>
        </article>
    );
}
