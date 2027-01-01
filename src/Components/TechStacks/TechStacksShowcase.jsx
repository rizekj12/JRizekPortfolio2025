import React, { useEffect, useRef, useState } from "react";
import styles from "./TechStacksShowcase.module.css";

const groups = [
    {
        key: "front-end", title: "Front End", items: [
            { name: "React", icon: "devicon-react-original" },
            { name: "TypeScript", icon: "devicon-typescript-plain" },
            { name: "JavaScript", icon: "devicon-javascript-plain" },
            { name: "HTML5", icon: "devicon-html5-plain" },
            { name: "CSS3", icon: "devicon-css3-plain" },
            { name: "Sass", icon: "devicon-sass-original" },
            { name: "Tailwind CSS", icon: "devicon-tailwindcss-plain" },
            { name: "Storybook", icon: "devicon-storybook-plain" },
            { name: "Jest", icon: "devicon-jest-plain" },
        ]
    },
    {
        key: "back-end", title: "Back End", items: [
            { name: "Node.js", icon: "devicon-nodejs-plain" },
            { name: "Python", icon: "devicon-python-plain" },
            { name: "Express", icon: "devicon-express-original" },
            { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
            { name: "MySQL", icon: "devicon-mysql-plain" },
            { name: "Bash", icon: "devicon-bash-plain" },
            { name: "PowerShell", icon: "devicon-powershell-plain" },
        ]
    },
    {
        key: "devops", title: "DevOps", items: [
            { name: "Jenkins", icon: "devicon-jenkins-plain" },
            { name: "Docker", icon: "devicon-docker-plain" },
            { name: "Ansible", icon: "devicon-ansible-plain" },
            { name: "Git", icon: "devicon-git-plain" },
            { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark" },
            { name: "Azure", icon: "devicon-azure-plain" },
            { name: "Linux (RHEL)", icon: "devicon-redhat-plain" },
            { name: "Groovy", icon: "devicon-groovy-plain" },
        ]
    },
    {
        key: "tools", title: "Tools", items: [
            { name: "VS Code", icon: "devicon-vscode-plain" },
            { name: "Postman", icon: "devicon-postman-plain" },
            { name: "Jira", icon: "devicon-jira-plain" },
            { name: "Figma", icon: "devicon-figma-plain" },
        ]
    },
];

export default function TechStacksShowcase() {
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
        <section id="tech" data-theme="light" ref={ref} className={`${styles.stack} ${visible ? styles.inView : ""}`} aria-labelledby="stack-title">
            <div className={styles.inner}>
                <div className={styles.header}>
                    <h2 id="stack-title" className={`${styles.title} gradient-text`}>Tech Stack</h2>
                </div>

                {groups.map(g => (
                    <div key={g.title} className={styles.row}>
                        <h3 className={`${styles.cat} gradient-text`}>{g.title}</h3>
                        <ul className={styles.items}>
                            {g.items.map((it, i) => (
                                <li key={it.name} className={styles.chip} style={{ animationDelay: `${0.06 * i + 0.08}s` }}>
                                    <i className={`${styles.icon} ${it.icon}`} aria-hidden="true" />
                                    <span className={styles.label}>{it.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
