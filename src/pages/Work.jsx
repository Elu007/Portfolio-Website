import React, { useState } from "react";
import "./Work.css";

/*
  Each case study has:
  - A recruiter-friendly headline
  - A short summary visible by default
  - Detailed challenge, approach and contributions
  - Technical concepts and learning outcomes
*/

const workSections = [
  {
    id: "adaptation",
    number: "01",
    category: "ADAPTABILITY & LEARNING",
    title: "Adapting to Angular 17+ & TypeScript",
    summary:
      "Transitioned from React and Node.js development to Angular 17+ and TypeScript, quickly adapting to an existing enterprise application and contributing to its development.",

    challenge:
      "My previous development experience was primarily with React, Node.js, Express.js, MongoDB, JavaScript, HTML5, CSS3 and Tailwind CSS. Joining a project built with Angular and TypeScript meant adapting to a different frontend framework, architecture and development workflow.",

    approach:
      "Focused on understanding the existing Angular application, its component structure, services, data flow and development conventions. I learned TypeScript and Angular 17+ while working on actual project requirements rather than limiting my learning to isolated examples.",

    contributions: [
      "Adapted from React-based development to Angular 17+ and TypeScript.",
      "Learned the existing component structure and application architecture.",
      "Started contributing to application features and frontend development.",
      "Worked with Angular components, services, forms and API integrations.",
      "Applied my existing JavaScript and frontend development knowledge to the new stack.",
    ],

    technologies: [
      "Angular 17+",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "RxJS",
    ],

    takeaway:
      "The experience strengthened my ability to adapt to unfamiliar technologies, understand an existing codebase and become productive in a new development environment.",
  },

  {
    id: "reactive-forms",
    number: "02",
    category: "FORMS & VALIDATION",
    title: "Complex Reactive Forms & Custom Validation",
    summary:
      "Developed complex Angular forms with custom validation, conditional behaviour, field-level error messages and controlled form interactions.",

    challenge:
      "The application required forms with several input types, conditional fields and specific validation rules. Simple required-field checks were not enough. For example, certain numerical fields had to reject negative values, and users needed clear feedback about exactly what was incorrect.",

    approach:
      "Initially worked with ngModel and subsequently moved to Angular Reactive Forms. This provided a more structured way to manage form controls, validation rules, form state and dynamic updates.",

    contributions: [
      "Developed forms using FormControl and Angular Reactive Forms.",
      "Implemented custom validators for project-specific requirements.",
      "Added checks for invalid numerical values, including negative inputs where they were not permitted.",
      "Displayed field-specific validation messages.",
      "Implemented conditional form behaviour and controlled field states.",
      "Disabled relevant actions when the form or required inputs were invalid.",
      "Managed validation when form fields or their dependencies changed.",
    ],

    technologies: [
      "Reactive Forms",
      "FormControl",
      "FormGroup",
      "Custom Validators",
      "TypeScript",
      "Angular",
    ],

    takeaway:
      "Learned the importance of choosing the right form architecture for complex applications and maintaining consistent validation when controls change dynamically.",
  },

  {
    id: "excel-tables",
    number: "03",
    category: "DATA HANDLING",
    title: "Excel Uploads, Editable Tables & Backend Feedback",
    summary:
      "Worked on Excel file uploads, structured data display, editable tables, validation and clear backend error and warning notifications.",

    challenge:
      "Users needed to upload Excel files, view the resulting information in the application and edit relevant data through tables. The application also needed to communicate backend failures and custom response messages clearly.",

    approach:
      "Worked on the upload-to-table workflow, including displaying data, managing editable values, validating changes and handling API responses. Distinguished warning and error conditions so that users received meaningful feedback.",

    contributions: [
      "Worked on Excel file upload functionality.",
      "Displayed uploaded information in structured tables.",
      "Implemented editable table interactions.",
      "Added validation for editable data.",
      "Handled backend response status codes and error scenarios.",
      "Displayed warning and error notifications through toast messages.",
      "Handled custom backend messages, including responses requiring JSON string parsing.",
    ],

    technologies: [
      "Angular",
      "TypeScript",
      "REST APIs",
      "JSON",
      "Editable Tables",
      "Toast Notifications",
    ],

    takeaway:
      "Strengthened my understanding of data-driven interfaces, API response handling and the importance of translating backend errors into useful frontend feedback.",
  },

  {
    id: "dependent-dropdowns",
    number: "04",
    category: "API INTEGRATION",
    title: "Dependent Dropdowns & Dynamic API Integration",
    summary:
      "Implemented API-driven dropdown interactions where selections determined subsequent endpoints, available fields and dependent form data.",

    challenge:
      "Changing one dropdown could affect several other fields. Different selections required different API endpoints and responses. Old selections or table data could become invalid, and stale values sometimes caused unexpected behaviour.",

    approach:
      "Worked on the form dependency flow so that changes to parent selections updated the relevant data and dependent controls. Investigated bugs related to old values, API responses, form resets and UI rendering.",

    contributions: [
      "Integrated APIs triggered by dropdown selection changes.",
      "Handled different API endpoints based on selected values.",
      "Cleared dependent form values when their parent selections changed.",
      "Managed updated options and dependent table data.",
      "Handled changes in validation and form state after dropdown updates.",
      "Investigated stale-data and unexpected UI rendering issues.",
      "Worked with the backend team to investigate API-related failures.",
    ],

    technologies: [
      "Angular",
      "Reactive Forms",
      "RxJS",
      "HttpClient",
      "REST APIs",
      "TypeScript",
    ],

    takeaway:
      "Developed a stronger understanding of dependent application state, asynchronous API requests and the importance of resetting outdated data before rendering new results.",
  },

  {
    id: "network-validation",
    number: "05",
    category: "SPECIALIZED VALIDATION",
    title: "IPv4 & IPv6 Validation and Payload Transformation",
    summary:
      "Worked on network address validation, customized data tables and API payloads involving different data formats and backend type requirements.",

    challenge:
      "Network configuration fields required specialized IPv4 and IPv6 validation rather than ordinary text checks. Different data points also needed customized table structures and API payloads. Some values arrived as strings but had to be supplied to the backend as numeric values.",

    approach:
      "Implemented format-specific validation and worked on customized table structures for the relevant network data. Also handled data transformation and additional checks before constructing API payloads.",

    contributions: [
      "Implemented IPv4 and IPv6 format validation.",
      "Worked on customized tables for different network data points.",
      "Prepared API payloads according to backend data contracts.",
      "Handled string-to-number conversion where integer values were expected.",
      "Added checks around transformed values and payload construction.",
      "Tested API requests and responses when integration issues occurred.",
      "Collaborated with backend developers to investigate errors and resolve data-contract mismatches.",
    ],

    technologies: [
      "IPv4",
      "IPv6",
      "TypeScript",
      "JavaScript",
      "REST APIs",
      "JSON",
      "Data Validation",
    ],

    takeaway:
      "Improved my understanding of specialized data validation, API contracts, type conversion and the importance of verifying both frontend payloads and backend responses.",
  },

  {
    id: "draft-management",
    number: "06",
    category: "USER EXPERIENCE & PERFORMANCE",
    title: "Draft Autosave, Debouncing & Restoration",
    summary:
      "Implemented draft retrieval, debounced autosave and a Load Draft feature so users could restore their last successfully saved information.",

    challenge:
      "Users could spend considerable time filling out complex forms. They needed to recover previously saved information after an interruption and restore a known saved version when they wanted to undo newer changes.",

    approach:
      "Retrieved the saved draft during component initialization and maintained a snapshot of the last successfully retrieved or saved data. Listened for form changes using valueChanges and used debouncing to reduce unnecessary save API calls.",

    contributions: [
      "Retrieved existing draft information during component initialization.",
      "Stored the retrieved draft as a reference snapshot in the component.",
      "Monitored form updates using Reactive Forms valueChanges.",
      "Used debouncing to reduce API requests while users were typing.",
      "Implemented draft-saving behaviour through backend API integration.",
      "Added a Load Draft action to restore the last saved data.",
      "Managed restoration separately from newly entered, unsaved form values.",
    ],

    technologies: [
      "Reactive Forms",
      "valueChanges",
      "debounceTime",
      "RxJS",
      "patchValue",
      "Angular",
      "REST APIs",
    ],

    takeaway:
      "Learned to distinguish between current form state, an in-memory snapshot and server-persisted data. The persisted backend draft supports recovery after a page reload or device interruption; a local component variable alone would not survive those events. Also learned the importance of preventing restoration from unintentionally triggering another autosave.",
  },

  {
    id: "role-access",
    number: "07",
    category: "ACCESSIBILITY OF FEATURES & UI CONTROL",
    title: "Admin and User Role-Based Interface",
    summary:
      "Implemented different frontend experiences for administrator and read-only user roles, controlling which interface actions were available to each role.",

    challenge:
      "The application needed to support users who could view information but could not modify or submit it, alongside administrators who needed access to editing and submission features. This requirement had to be addressed within the project timeline.",

    approach:
      "Implemented conditional frontend rendering based on the role information available to the application through its session or browser-side storage context. User-role interfaces exposed read-only functionality, while administrator interfaces exposed the relevant editing and submission controls.",

    contributions: [
      "Implemented role-dependent rendering of interface features.",
      "Provided read-only views for normal users.",
      "Restricted editing and submission controls in the user interface for read-only users.",
      "Enabled relevant editing and submission controls for administrators.",
      "Added role checks to applicable frontend interactions.",
      "Adapted the frontend workflow to meet the project requirement within the delivery timeline.",
    ],

    technologies: [
      "Angular",
      "TypeScript",
      "JavaScript",
      "Session Storage",
      "Local Storage",
      "Conditional Rendering",
    ],

    takeaway:
      "Learned to design role-dependent interfaces and understand the distinction between frontend access restrictions and actual application security. Browser-side role checks are for controlling the UI; protected backend operations must independently validate authorization on every request.",

    note:
      "This case study describes frontend role-based behaviour. It does not claim that browser storage alone provides secure authorization.",
  },

  {
    id: "reusable-components",
    number: "08",
    category: "REUSABILITY & UI/UX",
    title: "Reusable Components & Custom Multi-select",
    summary:
      "Created reusable interface utilities, including a customized multi-select feature for table data, with attention to consistent interaction and clear presentation of selected information.",

    challenge:
      "Several features were reused across different areas of the application. Repeating the same UI and interaction logic in multiple places could lead to inconsistent behaviour and additional maintenance work.",

    approach:
      "Identified repeated interface requirements and worked on reusable components. One example was a customized multi-select feature that allowed users to select several table entries and see the selected information clearly.",

    contributions: [
      "Developed reusable frontend utilities for repeated application requirements.",
      "Created a customized multi-select interaction for table data.",
      "Supported selecting multiple records or data points.",
      "Displayed selected information clearly in the interface.",
      "Worked on consistent selection behaviour and UI presentation.",
      "Focused on reusable implementation and a consistent experience across the application.",
    ],

    technologies: [
      "Angular",
      "TypeScript",
      "Reusable Components",
      "Component Communication",
      "CSS",
      "Responsive UI",
    ],

    takeaway:
      "Strengthened my understanding of component reusability, maintainability and how interaction design affects the usability of data-heavy applications.",
  },

  {
    id: "mentoring",
    number: "09",
    category: "MENTORING & TEAM OWNERSHIP",
    title: "Mentoring Three Junior Developers",
    summary:
      "Guided three junior developers starting with Angular, helping them understand component development, responsive interfaces, consistent tables and debugging approaches.",

    challenge:
      "Junior developers were getting started with Angular and needed guidance to follow the existing application structure, build consistent components and resolve issues during development.",

    approach:
      "Provided technical guidance, explained implementation approaches and helped identify code issues. Focused on making sure the team followed consistent UI patterns and maintainable development practices.",

    contributions: [
      "Guided three junior developers through Angular component development.",
      "Explained component setup and the application's frontend structure.",
      "Helped them develop responsive interfaces using CSS and media queries.",
      "Guided implementation of uniform table layouts across the application.",
      "Reviewed code and highlighted implementation issues.",
      "Helped investigate bugs when developers were unable to identify the cause.",
      "Encouraged reusable components and consistent coding practices.",
      "Shared knowledge and helped developers reason through their implementation problems.",
    ],

    technologies: [
      "Angular",
      "TypeScript",
      "CSS3",
      "Media Queries",
      "Responsive Design",
      "Code Reviews",
      "Debugging",
    ],

    takeaway:
      "Developed stronger technical communication and mentoring skills. Learned that helping developers understand why an issue occurs is more valuable than simply providing a quick code change.",
  },

  {
    id: "gitlab",
    number: "10",
    category: "COLLABORATION & SOURCE CONTROL",
    title: "GitLab Collaboration & Team Development",
    summary:
      "Adapted from individual GitHub-based projects to a collaborative enterprise workflow involving multiple developer branches, separate repositories and merge coordination.",

    challenge:
      "The project involved multiple frontend developers and a separate backend team working in different repositories. Changes had to be coordinated, and merge conflicts could arise when multiple developers modified related code.",

    approach:
      "Worked with the team's branch-based Git and GitLab workflow. Coordinated changes with other developers, resolved conflicts and tested integrated changes as part of the development process.",

    contributions: [
      "Worked with Git and GitLab in a shared development environment.",
      "Maintained individual development branches for assigned work.",
      "Coordinated code integration with other frontend developers.",
      "Collaborated with backend developers working in separate repositories.",
      "Resolved merge conflicts through investigation and team communication.",
      "Tested changes after integration to identify regressions.",
      "Worked within the team's GitLab CI/CD and testing workflow.",
    ],

    technologies: [
      "Git",
      "GitLab",
      "Branches",
      "Merge Conflicts",
      "Code Integration",
      "CI/CD Workflow",
    ],

    takeaway:
      "Gained practical experience working in a collaborative enterprise development environment, coordinating changes across developers and understanding the importance of communication during code integration.",
  },

  {
    id: "release-management",
    number: "11",
    category: "RELEASE & VERSION MANAGEMENT",
    title: "Version-Specific Maintenance & Internal Deployments",
    summary:
      "Maintained application features across multiple versions, separate development branches and corresponding internal deployment environments.",

    challenge:
      "Different versions of the application were deployed on separate internal servers. Some features were available only in specific versions, meaning changes needed to be managed carefully rather than applied indiscriminately to every release.",

    approach:
      "Worked with version-specific branches and maintained the relevant code for different application releases. Prepared and deployed changes to the appropriate internal environment while considering which features belonged to each version.",

    contributions: [
      "Maintained code across multiple application versions.",
      "Worked with separate branches corresponding to different releases.",
      "Considered version-specific feature availability while making changes.",
      "Prepared code for deployment to the appropriate internal environment.",
      "Maintained existing features while incorporating version-specific updates.",
      "Coordinated changes and fixes across the relevant branches.",
      "Worked with the team's release and deployment process as the application evolved.",
    ],

    technologies: [
      "Git",
      "GitLab",
      "Branch Management",
      "Version Control",
      "Release Management",
      "Internal Deployments",
    ],

    takeaway:
      "Developed a better understanding of maintaining enterprise applications beyond a single release, including branch discipline, version compatibility, coordinated fixes and environment-specific deployment requirements.",
  },
];

const previousTechnologies = [
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
];

const currentTechnologies = [
  "Angular 17+",
  "TypeScript",
  "RxJS",
  "Reactive Forms",
  "REST APIs",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Git",
  "GitLab",
];

const Work = () => {
  const [expandedSections, setExpandedSections] = useState(
    () => new Set()
  );

  const toggleSection = (sectionId) => {
    setExpandedSections((previous) => {
      const updated = new Set(previous);

      if (updated.has(sectionId)) {
        updated.delete(sectionId);
      } else {
        updated.add(sectionId);
      }

      return updated;
    });
  };

  const expandAll = () => {
    setExpandedSections(
      new Set(workSections.map((section) => section.id))
    );
  };

  const collapseAll = () => {
    setExpandedSections(new Set());
  };

  const allExpanded =
    expandedSections.size === workSections.length;

  return (
    <main className="work-page page-shell">
      {/* Background effects */}
      <div className="work-background-grid" aria-hidden="true" />
      <div className="work-glow work-glow-one" aria-hidden="true" />
      <div className="work-glow work-glow-two" aria-hidden="true" />

      <div className="work-container">

        {/* =================================
            PAGE HEADER
        ================================== */}

        <header className="work-header">
          <div className="page-eyebrow work-header-eyebrow">
            <span className="page-eyebrow-dot" />
            04 / PROFESSIONAL_ENGINEERING_WORK
          </div>

          <h1>
            Engineering Work
            <span> & Contributions.</span>
          </h1>

          <p>
            A closer look at the engineering challenges I've worked on,
            the solutions I've contributed to and the lessons I've
            learned while building and maintaining enterprise
            applications.
          </p>

          <div className="work-header-hint">
            <span className="work-hint-symbol">+</span>
            Explore each area to understand the problem, my approach
            and the technical implementation.
          </div>
        </header>

        {/* =================================
            FEATURED PROFESSIONAL WORK
        ================================== */}

        <section className="work-role-card">
          <div className="work-role-topline">
            <span>FEATURED PROFESSIONAL WORK</span>
            <span className="work-confidentiality-label">
              INTERNAL PROJECT · DETAILS GENERALIZED
            </span>
          </div>

          <div className="work-role-layout">
            <div className="work-role-main">
              <div className="work-role-company">
                TATA CONSULTANCY SERVICES
              </div>

              <h2>
                Telecom Network Deployment
                <span> Configurator & Validator</span>
              </h2>

              <p className="work-role-description">
                Contributed to frontend engineering for an enterprise
                telecom application, working on complex configuration
                workflows, data validation, API integrations and
                reusable user interface components.
              </p>

              <div className="work-role-meta">
                <span>Enterprise Telecom Domain</span>
                <span className="work-meta-separator">•</span>
                <span>August 2024 – Present</span>
              </div>
            </div>

            <div className="work-role-aside">
              <span className="work-role-aside-label">
                CURRENT DESIGNATION
              </span>

              <strong>System Engineer</strong>

              <span className="work-role-aside-divider" />

              <span className="work-role-aside-label">
                PRIMARY FRONTEND STACK
              </span>

              <strong>Angular 17+ & TypeScript</strong>
            </div>
          </div>

          <div className="work-role-stats">
            <div className="work-stat">
              <strong>03</strong>
              <span>Junior developers mentored</span>
            </div>

            <div className="work-stat">
              <strong>11</strong>
              <span>Areas of contribution</span>
            </div>

            <div className="work-stat">
              <strong>Multi-version</strong>
              <span>Application maintenance</span>
            </div>
          </div>
        </section>

        {/* =================================
            TECHNOLOGY JOURNEY
        ================================== */}

        <section className="work-technology-section">
          <div className="work-section-heading">
            <div>
              <span className="work-section-eyebrow">
                TECHNOLOGY JOURNEY
              </span>

              <h2>From my existing stack to enterprise Angular</h2>

              <p>
                My previous development experience helped me adapt
                quickly to the project's frontend requirements.
              </p>
            </div>
          </div>

          <div className="work-technology-grid">
            <div className="work-technology-card">
              <span className="work-technology-label">
                PREVIOUS DEVELOPMENT EXPERIENCE
              </span>

              <h3>My starting stack</h3>

              <div className="work-tech-tags">
                {previousTechnologies.map((technology) => (
                  <span className="work-tech-tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="work-technology-card work-technology-card-current">
              <span className="work-technology-label">
                PROFESSIONAL PROJECT STACK
              </span>

              <h3>Technologies used in my work</h3>

              <div className="work-tech-tags">
                {currentTechnologies.map((technology) => (
                  <span className="work-tech-tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================
            CASE STUDIES
        ================================== */}

        <section className="work-cases-section">
          <div className="work-cases-heading">
            <div>
              <span className="work-section-eyebrow">
                ENGINEERING CONTRIBUTIONS
              </span>

              <h2>What I worked on.</h2>

              <p>
                Each section highlights a technical area, the
                challenge behind it and how I approached the work.
              </p>
            </div>

            <div className="work-expand-actions">
              <button
                type="button"
                onClick={allExpanded ? collapseAll : expandAll}
                className="work-expand-all-button"
              >
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            </div>
          </div>

          <div className="work-case-list">
            {workSections.map((section) => {
              const isExpanded = expandedSections.has(section.id);
              const detailsId = `work-details-${section.id}`;

              return (
                <article
                  className={`work-case-card ${isExpanded ? "work-case-expanded" : ""
                    }`}
                  key={section.id}
                >
                  {/* Accordion trigger */}
                  <button
                    type="button"
                    className="work-case-trigger"
                    onClick={() => toggleSection(section.id)}
                    aria-expanded={isExpanded}
                    aria-controls={detailsId}
                  >
                    <span className="work-case-number">
                      {section.number}
                    </span>

                    <span className="work-case-heading">
                      <span className="work-case-category">
                        {section.category}
                      </span>

                      <span className="work-case-title">
                        {section.title}
                      </span>

                      <span className="work-case-summary">
                        {section.summary}
                      </span>
                    </span>

                    <span
                      className="work-case-toggle"
                      aria-hidden="true"
                    >
                      {isExpanded ? "−" : "+"}
                    </span>
                  </button>

                  {/* Expandable content */}
                  {isExpanded && (
                    <div
                      className="work-case-details"
                      id={detailsId}
                    >
                      <div className="work-detail-grid">

                        <div className="work-detail-block">
                          <h4>The challenge</h4>
                          <p>{section.challenge}</p>
                        </div>

                        <div className="work-detail-block">
                          <h4>My approach</h4>
                          <p>{section.approach}</p>
                        </div>

                        <div className="work-detail-block work-detail-block-wide">
                          <h4>What I worked on</h4>

                          <ul className="work-contribution-list">
                            {section.contributions.map(
                              (contribution, index) => (
                                <li key={index}>{contribution}</li>
                              )
                            )}
                          </ul>
                        </div>

                        <div className="work-detail-block work-detail-block-wide">
                          <h4>Technical focus</h4>

                          <div className="work-tech-tags work-detail-tags">
                            {section.technologies.map((technology) => (
                              <span
                                className="work-tech-tag"
                                key={technology}
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="work-detail-block work-detail-block-wide work-takeaway">
                          <h4>Engineering takeaway</h4>
                          <p>{section.takeaway}</p>
                        </div>

                        {section.note && (
                          <div className="work-detail-note work-detail-block-wide">
                            <span className="work-detail-note-label">
                              IMPLEMENTATION SCOPE
                            </span>
                            <p>{section.note}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* =================================
            PROFESSIONAL SUMMARY
        ================================== */}

        <section className="work-closing-card">
          <div className="work-closing-symbol">
            {"</>"}
          </div>

          <div>
            <span className="work-section-eyebrow">
              BEYOND WRITING CODE
            </span>

            <h2>Engineering is also about ownership.</h2>

            <p>
              My experience has helped me grow beyond individual
              feature development through debugging, collaboration,
              mentoring, maintaining application versions and
              understanding how frontend decisions affect the
              complete application workflow.
            </p>
          </div>
        </section>

        {/* Confidentiality note */}
        <footer className="work-confidentiality-note">
          <span className="work-confidentiality-dot" />

          <p>
            This page describes my professional contributions at a
            generalized level. Internal source code, client-specific
            information, confidential architecture and proprietary
            implementation details are intentionally excluded.
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Work;