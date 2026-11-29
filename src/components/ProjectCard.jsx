
import React from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import "./ProjectCard.css";

const getValidUrl = (url) => {
  if (typeof url !== "string" || !url.trim()) {
    return null;
  }

  try {
    const parsedUrl = new URL(url);

    if (!["https:", "http:"].includes(parsedUrl.protocol)) {
      return null;
    }

    return parsedUrl.href;
  } catch {
    return null;
  }
};

const ProjectCard = ({
  imageSrc,
  demoLink,
  sourceLink,
  projectName,
  description,
}) => {
  const validDemoLink = getValidUrl(demoLink);
  const validSourceLink = getValidUrl(sourceLink);

  const hasLinks = validDemoLink || validSourceLink;

  return (
    <article className="project-card">
      {/* Project Image */}
      <div className="project-card-image-wrapper">
        <img
          src={imageSrc}
          alt={`${projectName} project preview`}
          className="project-card-image"
          loading="lazy"
          decoding="async"
        />

        <div className="project-card-image-overlay" />

        <span className="project-card-label">PROJECT</span>
      </div>

      {/* Project Information */}
      <div className="project-card-content">
        <h3 className="project-card-title">
          {projectName}
        </h3>

        <p className="project-card-description">
          {description}
        </p>

        {/* Conditional Project Links */}
        <div className="project-card-actions">
          {validDemoLink && (
            <a
              href={validDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-button project-demo-button"
              aria-label={`View ${projectName} live demo`}
            >
              <ExternalLink size={16} />
              <span>Live Demo</span>
              <ArrowUpRight size={15} className="project-button-arrow" />
            </a>
          )}

          {validSourceLink && (
            <a
              href={validSourceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-button project-source-button"
              aria-label={`View ${projectName} source code`}
            >
              <FaGithub  size={17} />
              <span>Source Code</span>
              <ArrowUpRight size={15} className="project-button-arrow" />
            </a>
          )}

          {!hasLinks && (
            <span className="project-card-no-links">
              Links coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;