import React from "react";
import styles from "./Projects.module.css";
import ProjectCard from "./ProjectCard";

// Full-width slot at the top of the section, for projects marked featured.
export default function FeaturedProject({ project }) {
    return (
        <li className={`${styles.item} ${styles.featured}`}>
            <ProjectCard project={project} />
        </li>
    );
}
