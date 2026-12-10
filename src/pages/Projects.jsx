import React from "react";
import ProjectCard from "../components/ProjectCard";
import "./Projects.css";

const projects = [
  {
    projectName: "TextUtils",
    imageSrc: "/images/textutils.jpg",
    description:
      "A text utility application built with Next.js, featuring AI-powered tools, content generation and document assistance.",
    demoLink: "https://text-utils-next.vercel.app",
    sourceLink: "https://github.com/Elu007/TextUtils-Next",
  },
  {
    projectName: "CrypSEA",
    imageSrc: "/images/crypsea.jpg",
    description:
      "A cryptocurrency tracking platform featuring live prices, interactive charts, crypto news, blogs and AI-powered assistance.",
    demoLink: "https://cryp-sea-kappa.vercel.app",
    sourceLink: "https://github.com/Elu007/CrypSEA",
  },
  {
    projectName: "GenZ Store",
    imageSrc: "/images/genz.jpg",
    description:
      "A MERN-based e-commerce application bringing favourite shopping products together in one place.",
    sourceLink: "https://github.com/Elu007/GenZ-Store",
  },
  {
    projectName: "React Weather App",
    imageSrc: "/images/weatherapp.jpg",
    description:
      "A React-based weather application with live weather information and a dark mode toggle.",
    demoLink: "https://elu007.github.io/React-Weather-App",
    sourceLink: "https://github.com/Elu007/React-Weather-App",
  },
  {
    projectName: "Crypto Price Chrome Extension",
    imageSrc: "/images/cryptoextension.jpg",
    description:
      "A Chrome extension that lets users check live cryptocurrency prices with just one click.",
    sourceLink:
      "https://github.com/Elu007/CryptoCurrency-Live-Prices",
  },
  {
    projectName: "Daily Quotes Chrome Extension",
    imageSrc: "/images/dailyquotes.jpg",
    description:
      "A Chrome extension that displays motivational quotes with just one click.",
    sourceLink: "https://github.com/Elu007/Daily-Quotes",
  },
];

const Projects = () => {
  return (
    <main className="projects-page page-shell">
      <div className="projects-container">
        <header className="projects-header">
          <div className="page-eyebrow projects-header-eyebrow">
            <span className="page-eyebrow-dot" />
            03 / SELECTED_PROJECTS
          </div>

          <h1>
            Featured <span>Projects.</span>
          </h1>

          <p>
            A collection of applications and experiments I've built
            using modern web technologies and AI.
          </p>
        </header>

        <section className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.projectName}
              {...project}
            />
          ))}
        </section>
      </div>
    </main>
  );
};

export default Projects;