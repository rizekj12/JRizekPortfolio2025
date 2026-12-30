import React from "react";
import styles from "./Projects.module.css";
import f from "./FeaturedProject.module.css";
import ProjectCard from "./ProjectCard";

// Full-width slot at the top of the section, for projects marked featured.
// With a logo and shots it shows the product beside the copy; without them, a wide plain card.
export default function FeaturedProject({ project: p }) {
    return (
        <li className={`${styles.item} ${styles.featured}`}>
            {p.shots ? <Showcase project={p} /> : <ProjectCard project={p} />}
        </li>
    );
}

function Showcase({ project: p }) {
    return (
        <article className={f.showcase}>
            <div className={f.copy}>
                <h3 className={f.name}>
                    {p.logo ? <img src={p.logo} alt={p.title} className={f.logo} /> : p.title}
                </h3>
                <p className={f.description}>{p.description}</p>
                {p.story && <p className={f.detail}>{p.story}</p>}
                {p.detail && <p className={f.detail}>{p.detail}</p>}

                <ul role="list" className={f.tech} aria-label="Built with">
                    {p.tech.map((t) => <li key={t}>{t}</li>)}
                </ul>

                <div className={f.links}>
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer" className={f.primary}>Visit {p.title}</a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className={f.secondary}>View the code</a>}
                </div>
                {p.status && <p className={f.status}>{p.status}</p>}
            </div>

            <div className={f.shots}>
                <img {...p.shots.main} className={f.mainShot} loading="lazy" />
                <img {...p.shots.inset} className={f.insetShot} loading="lazy" />
            </div>
        </article>
    );
}
