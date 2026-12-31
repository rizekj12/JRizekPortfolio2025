import React from "react";
import styles from "./Projects.module.css";
import ProjectCard from "./ProjectCard";
import Showcase from "./Showcase";

// Full-width slot at the top of the section, for projects marked featured.
// With shots it shows the product beside the copy; without them, a wide plain card.
export default function FeaturedProject({ project }) {
    return (
        <li className={`${styles.item} ${styles.featured}`}>
            {project.shots ? <Showcase project={project} /> : <ProjectCard project={project} />}
        </li>
    );
}
