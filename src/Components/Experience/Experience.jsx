import React, { useEffect, useRef, useState } from "react";
import styles from "./Experience.module.css";

/**
 * Single source of truth for this section, newest role first.
 * Keep it in step with the current resume.
 */
const ROLES = [
    {
        title: "Full-Stack Engineer",
        company: "Aretech",
        dates: "Sep 2026 – Present",
        bullets: [
            "Work across the front end and back end, with some data engineering.",
        ],
    },
    {
        title: "Front End Developer",
        company: "Peraton",
        dates: "Jun 2026 – Sep 2026",
        bullets: [
            "Developed UI features for the Defense Counterintelligence and Security Agency (DCSA) with React, JavaScript, TypeScript, HTML and CSS.",
            "Integrated front-end components with REST APIs in a secure federal environment.",
            "Ensured Section 508 compliance and cross-browser compatibility.",
            "Took part in Agile ceremonies and code reviews.",
        ],
    },
    {
        title: "DevSecOps & Front-End Engineer (Contract)",
        company: "Monkton",
        dates: "Feb 2026 – Jun 2026",
        bullets: [
            "Built a React and TypeScript proof of concept in Palantir Foundry, with a file table, breadcrumb navigation, drag-and-drop uploads, and metadata and chain-of-custody panels.",
            "Developed the evidence storage UI for IRS Criminal Investigations.",
            "Created reusable React components with Blueprint.js and Material React Table.",
            "Worked with the DevOps team on an observability stack for a Java Spring Boot application, using Grafana, Prometheus, Loki, Tempo and Alloy.",
        ],
    },
    {
        title: "Front End Developer",
        company: "Cherokee Federal",
        location: "Remote / Orlando, FL",
        dates: "Jun 2024 – Nov 2025",
        bullets: [
            "Developed new features for the IRS website with React, JavaScript, TypeScript, HTML and CSS.",
            "Built and maintained a reusable component library in Storybook.",
            "Served as Scrum Master, identifying and removing technical blockers.",
            "Reviewed code and wrote onboarding documentation for new developers.",
        ],
    },
    {
        title: "Senior Front-End Developer (Contract)",
        company: "Deloitte",
        location: "Remote",
        dates: "Feb 2024 – Jun 2024",
        bullets: [
            "Developed new IRS website features with React and TypeScript, focusing on accessibility and cross-platform compatibility.",
            "Wrote unit tests with Jest and React Testing Library.",
            "Conducted detailed code reviews.",
        ],
    },
    {
        title: "Software Engineer, Senior Consultant",
        company: "Booz Allen Hamilton",
        location: "Remote",
        dates: "Sep 2022 – Feb 2024",
        bullets: [
            "Drove front-end development across 4 projects with React, Angular, TypeScript and Tailwind CSS.",
            "Built a React and Tailwind CSS proof-of-concept site that helped win a new IRS contract.",
            "Designed and optimized deployment pipelines with AWS EC2, Ansible, Jenkins and Docker, achieving $15M in cost savings.",
            "Built proof-of-concept sites with Django REST back ends and React front ends.",
        ],
    },
    {
        title: "Software Engineering Senior Analyst",
        company: "Accenture Federal Services",
        location: "Remote",
        dates: "Oct 2021 – Oct 2022",
        bullets: [
            "Automated Red Hat Linux and Windows server configuration with shell scripts, Ansible playbooks and Dockerfiles.",
            "Led quality assurance for a team of 10 across cloud and on-premise servers.",
            "Led a consulting portfolio of 3 major military clients, with 98% client satisfaction year over year.",
        ],
    },
    {
        title: "Junior DevOps / Front-End Engineer (Contract)",
        company: "Chubb North America Insurance",
        location: "Remote",
        dates: "Apr 2021 – Oct 2021",
        bullets: [
            "Contributed to front-end development and DevOps pipelines for claims software, modernizing legacy scripts and improving deployment efficiency.",
            "Managed source control with Git and GitHub.",
        ],
    },
    {
        title: "Junior Software Engineer (Contract)",
        company: "Verizon",
        location: "Remote",
        dates: "Jan 2021 – Apr 2021",
        bullets: [
            "Developed and maintained an e-commerce website with React, JavaScript and HTML.",
            "Fixed front-end accessibility issues, saving the company $75K in liability costs.",
        ],
    },
];

// Older roles stay hidden until the button below the list is clicked.
const RECENT_ROLES = 3;

export default function Experience() {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    const [showAll, setShowAll] = useState(false);

    const toggle = () => {
        // Closing removes the cards above the button, so go back to the section top.
        if (showAll) ref.current?.scrollIntoView({ block: "start" });
        setShowAll(!showAll);
    };

    useEffect(() => {
        // No ratio threshold: on phones the section is several screens tall,
        // so a fixed share of it may never fit in the viewport.
        const io = new IntersectionObserver((entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            setVisible(true);
            io.disconnect();
        }, { rootMargin: "0px 0px -15% 0px" });
        if (ref.current) io.observe(ref.current);
        return () => io.disconnect();
    }, []);

    return (
        <section id="experience" ref={ref} className={`${styles.section} ${visible ? styles.inView : ""}`} aria-labelledby="exp-title">
            <div className={styles.inner}>
                <h2 id="exp-title" className={`${styles.title}`}>Professional Experience</h2>

                <ol id="exp-roles" className={styles.timeline}>
                    {(showAll ? ROLES : ROLES.slice(0, RECENT_ROLES)).map((r, idx) => (
                        <li key={r.title + idx} className={styles.item}>
                            {/* timeline node */}
                            <span className={styles.node} aria-hidden="true">
                                <span className={styles.nodeInner} />
                            </span>

                            {/* card */}
                            <article className={styles.card}>
                                <header className={styles.header}>
                                    <div className={styles.hgroup}>
                                        <h3 className={styles.role}>{r.title}</h3>
                                        <p className={styles.meta}>
                                            <span className={styles.company}>{r.company}</span>
                                            {r.location ? <> · <span>{r.location}</span></> : null}
                                        </p>
                                    </div>
                                    <span className={styles.dates} aria-label="Dates">{r.dates}</span>
                                </header>

                                <ul className={styles.bullets}>
                                    {r.bullets.map((b, i) => <li key={i}>{b}</li>)}
                                </ul>
                            </article>
                        </li>
                    ))}
                </ol>

                <button type="button" className={styles.more} aria-expanded={showAll} aria-controls="exp-roles" onClick={toggle}>
                    {showAll ? "Show less" : "View more of my work experience"}
                </button>
            </div>
        </section>
    );
}
