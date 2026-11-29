
import {
  ArrowUpRight,
  CalendarDays,
  BriefcaseBusiness,
  Building2,
  Code2,
  CheckCircle2,
  Award,
  GraduationCap,
  FileBadge,
  PenTool,
  Trophy,
  ExternalLink,
} from "lucide-react";

import "./Experience.css";

const tcsHighlights = [
  "Enforced Angular and TypeScript coding standards, led code reviews, and mentored 3 junior developers.",
  "Architected Angular services for REST API integrations and optimized JSON payload handling, improving API efficiency by 20%.",
  "Built complex Reactive Forms with dynamic validation logic and developed responsive interfaces using Tailwind CSS and Preline CSS.",
  "Reduced perceived frontend latency by 30% through lazy loading, bundle splitting and OnPush change-detection tuning.",
  "Integrated unit and integration tests into GitLab CI and collaborated with Node.js and Spring Boot teams on API contracts.",
];

const tcsMetrics = [
  { value: "20%", label: "API efficiency improvement" },
  { value: "30%", label: "Reduced perceived frontend latency" },
  { value: "3", label: "Junior developers mentored" },
];

const tcsTechnologies = [
  "Angular",
  "TypeScript",
  "RxJS",
  "REST APIs",
  "Tailwind CSS",
  "Preline CSS",
  "GitLab CI",
  "Node.js",
  "Spring Boot",
];

const internships = [
  {
    company: "JP Morgan Chase & Co.",
    role: "Software Development Intern",
    period: "July 2023",
    type: "Virtual Experience",
    image: "/images/JP.svg",
    imageAlt: "JP Morgan Chase software development internship certificate",
    description:
      "Completed a virtual software development experience focused on visualizing stock market data.",
    highlights: [
      "Displayed stock market data using React.js graphs and a Python server.",
      "Visualized the price changes of two equities.",
      "Represented stock lows, highs and price fluctuations within a given range.",
    ],
    tags: ["React.js", "Python", "Data Visualization", "Stock Market"],
  },
  {
    company: "Let's Grow More",
    role: "Web Development Intern",
    period: "March 2023",
    type: "Internship",
    image: "/images/lgm.svg",
    imageAlt: "Let's Grow More internship certificate",
    description:
      "Worked on four separate web development projects during the internship.",
    highlights: [
      "Calculator using HTML, CSS and JavaScript.",
      "React application to fetch user details through an API.",
      "Student enrollment form with data stored in localStorage.",
      "To-do list application using HTML, CSS and JavaScript.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "React", "REST APIs"],
  },
];

const freelanceWork = [
  {
    company: "GeeksforGeeks",
    role: "Freelance Technical Content Writer",
    image: "/images/gfg.svg",
    imageAlt: "GeeksforGeeks",
    description:
      "Contributed as a freelance technical content writer.",
  },
  {
    company: "Shiksha",
    role: "Freelance Technical Content Writer",
    period: "May – June 2023",
    image: "/images/shiksha.svg",
    imageAlt: "Shiksha",
    description:
      "Worked as a freelance technical content writer, contributing technical articles.",
  },
];

const certifications = [
  {
    title: "MERN Stack Certification",
    provider: "Udemy",
    image: "/images/mern.svg",
    imageAlt: "MERN certificate",
    link: null,
  },
  {
    title: "Angular Certification",
    provider: "Udemy",
    image: "/images/angular.svg",
    imageAlt: "Angular certificate",
    link: null,
  },
  {
    title: "UX Certification",
    provider: "Udemy",
    image: "/images/ux.svg",
    imageAlt: "UX certificate",
    link: null,
  },
  {
    title: "Java (Basic)",
    provider: "HackerRank",
    image: "/images/hackerrank.svg",
    imageAlt: "HackerRank Java certificate",
    link: "https://www.hackerrank.com/certificates/bfb8e7b6f074",
  },
  {
    title: "Programming Foundations with JavaScript, HTML and CSS",
    provider: "Duke University · Coursera",
    image: "/images/course.svg",
    imageAlt: "Coursera certificate",
    link: null,
  },
];

const additionalLearning = [
  "Complete Angular Course 2025",
  "Prompt Engineering",
  "AI APIs for Developers",
  "Spring Boot & Spring Framework with Java",
];

const Experience = () => {
  return (
    <main className="experience-page relative isolate min-h-[calc(100vh-4rem)] overflow-hidden text-white">

      {/* Background Effects */}
      <div className="experience-grid-overlay pointer-events-none absolute inset-0" />

      <div className="experience-glow experience-glow-one pointer-events-none absolute" />
      <div className="experience-glow experience-glow-two pointer-events-none absolute" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">

        {/* =====================================
            PAGE HEADER
        ====================================== */}

        <header className="experience-page-header mb-12 text-center">

          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="experience-status-dot" />

            <span className="font-mono text-[10px] tracking-[0.2em] text-emerald-400">
              CAREER_AND_PROFESSIONAL_JOURNEY
            </span>
          </div>

          <h1 className="experience-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Experience<span className="text-emerald-400">.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            My professional journey, development experiences and
            continuous efforts to grow as a software engineer.
          </p>

        </header>


        {/* =====================================
            CURRENT EXPERIENCE - TCS
        ====================================== */}

        <section className="experience-featured-section">

          {/* Section Label */}
          <div className="mb-5 flex items-center justify-between gap-3">

            <div className="flex items-center gap-2">
              <BriefcaseBusiness size={18} className="text-emerald-400" />

              <h2 className="font-mono text-xs tracking-[0.15em] text-zinc-300">
                01 / CURRENT EXPERIENCE
              </h2>
            </div>

            <span className="experience-current-badge">
              <span className="experience-status-dot" />
              CURRENT ROLE
            </span>

          </div>


          {/* Featured TCS Card */}
          <article className="experience-featured-card">

            {/* Company Header */}
            <div className="experience-featured-header">

              <div className="experience-company-logo-panel">
                <img
                  src="/icons/tcs.png"
                  alt="Tata Consultancy Services"
                  className="experience-tcs-logo"
                />
              </div>

              <div className="min-w-0 flex-1">

                <p className="font-mono text-[10px] tracking-[0.18em] text-emerald-400">
                  SOFTWARE DEVELOPMENT · TELECOM DOMAIN
                </p>

                <h2 className="mt-2 text-xl font-bold text-zinc-100 sm:text-2xl">
                  Tata Consultancy Services
                </h2>

                <h3 className="mt-2 text-sm font-semibold text-emerald-300 sm:text-base">
                  Assistant System Engineer
                  <span className="mx-2 text-zinc-600">·</span>
                  Frontend Developer
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-3">

                  <span className="experience-meta-chip">
                    <CalendarDays size={13} />
                    August 2024 – Present
                  </span>

                  <span className="experience-meta-chip">
                    <Building2 size={13} />
                    Telecom Domain
                  </span>

                </div>

              </div>

            </div>


            {/* Role Overview */}
            <div className="experience-description mt-7">

              <p className="text-sm leading-7 text-zinc-400 sm:text-[15px]">
                Working as a frontend developer within the Telecom domain,
                primarily building Angular applications, integrating REST APIs,
                improving application performance and contributing to
                engineering quality through code reviews and testing.
              </p>

            </div>


            {/* Performance Metrics */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">

              {tcsMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="experience-metric-card"
                >

                  <h3 className="text-3xl font-bold tracking-tight text-emerald-300">
                    {metric.value}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-zinc-400">
                    {metric.label}
                  </p>

                </div>
              ))}

            </div>


            {/* Key Responsibilities */}
            <div className="mt-8">

              <div className="mb-5 flex items-center gap-2">
                <Code2 size={17} className="text-emerald-400" />

                <h3 className="text-sm font-semibold text-zinc-200">
                  Key Contributions & Responsibilities
                </h3>
              </div>

              <div className="space-y-4">

                {tcsHighlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="experience-highlight"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald-400"
                    />

                    <p className="text-sm leading-6 text-zinc-400">
                      {highlight}
                    </p>

                  </div>
                ))}

              </div>

            </div>


            {/* Technologies */}
            <div className="mt-8 border-t border-white/[0.07] pt-6">

              <p className="mb-4 font-mono text-[10px] tracking-[0.15em] text-zinc-500">
                TECHNOLOGIES_AND_TOOLS
              </p>

              <div className="flex flex-wrap gap-2">

                {tcsTechnologies.map((technology) => (
                  <span
                    key={technology}
                    className="experience-tech-tag"
                  >
                    {technology}
                  </span>
                ))}

              </div>

            </div>


            {/* TCS Learning Recognition */}
            <div className="experience-recognition mt-8">

              <div className="flex items-center gap-2">
                <Award size={18} className="text-emerald-400" />

                <h3 className="text-sm font-semibold text-zinc-200">
                  TCS iEvolve · Learning Recognition
                </h3>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div>
                  <p className="text-xl font-bold text-emerald-300">
                    2,800+
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Learning points
                  </p>
                </div>

                <div>
                  <p className="text-xl font-bold text-emerald-300">
                    4
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Management appreciation notes
                  </p>
                </div>

                <div>
                  <p className="text-xl font-bold text-emerald-300">
                    E1
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Competencies earned
                  </p>
                </div>

              </div>

              <p className="mt-4 text-xs leading-5 text-zinc-500">
                Competencies include HTML, CSS, React.js and Angular.
              </p>

            </div>

          </article>

        </section>


        {/* =====================================
            INTERNSHIPS
        ====================================== */}

        <section className="mt-16">

          <div className="mb-6 flex items-center gap-3">
            <GraduationCap size={19} className="text-emerald-400" />

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-400">
                02 / EARLIER EXPERIENCE
              </p>

              <h2 className="mt-1 text-2xl font-semibold text-zinc-100">
                Internships
              </h2>
            </div>
          </div>


          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

            {internships.map((internship, index) => (
              <article
                key={internship.company}
                className="experience-history-card"
              >

                {/* Internship Header */}
                <div className="flex items-start gap-4">

                  <div className="experience-history-image">
                    <img
                      src={internship.image}
                      alt={internship.imageAlt}
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0 flex-1">

                    <span className="font-mono text-[9px] tracking-widest text-emerald-400">
                      0{index + 1} / {internship.type.toUpperCase()}
                    </span>

                    <h3 className="mt-2 text-base font-semibold text-zinc-100">
                      {internship.company}
                    </h3>

                    <p className="mt-1 text-sm text-emerald-300">
                      {internship.role}
                    </p>

                    <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                      <CalendarDays size={12} />
                      {internship.period}
                    </p>

                  </div>

                </div>


                <p className="mt-6 text-sm leading-6 text-zinc-400">
                  {internship.description}
                </p>


                {/* Highlights */}
                <div className="mt-5 space-y-3">

                  {internship.highlights.map((highlight, highlightIndex) => (
                    <div
                      key={highlightIndex}
                      className="flex items-start gap-2.5"
                    >
                      <CheckCircle2
                        size={14}
                        className="mt-1 shrink-0 text-emerald-500"
                      />

                      <p className="text-xs leading-5 text-zinc-400">
                        {highlight}
                      </p>

                    </div>
                  ))}

                </div>


                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-2">

                  {internship.tags.map((tag) => (
                    <span
                      key={tag}
                      className="experience-tech-tag"
                    >
                      {tag}
                    </span>
                  ))}

                </div>

              </article>
            ))}

          </div>

        </section>


        {/* =====================================
            FREELANCE WORK
        ====================================== */}

        <section className="mt-16">

          <div className="mb-6 flex items-center gap-3">
            <PenTool size={19} className="text-emerald-400" />

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-400">
                03 / CONTENT & WRITING
              </p>

              <h2 className="mt-1 text-2xl font-semibold text-zinc-100">
                Freelance Work
              </h2>
            </div>
          </div>


          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {freelanceWork.map((work, index) => (
              <article
                key={work.company}
                className="experience-freelance-card"
              >

                <div className="flex items-center gap-4">

                  <div className="experience-freelance-image">
                    <img
                      src={work.image}
                      alt={work.imageAlt}
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0 flex-1">

                    <span className="font-mono text-[9px] tracking-widest text-emerald-400">
                      0{index + 1} / FREELANCE
                    </span>

                    <h3 className="mt-2 text-base font-semibold text-zinc-100">
                      {work.company}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-emerald-300">
                      {work.role}
                    </p>

                    {work.period && (
                      <p className="mt-2 font-mono text-[10px] text-zinc-500">
                        {work.period}
                      </p>
                    )}

                  </div>

                </div>

                <p className="mt-5 text-sm leading-6 text-zinc-400">
                  {work.description}
                </p>

              </article>
            ))}

          </div>

        </section>


        {/* =====================================
            CERTIFICATIONS
        ====================================== */}

        <section className="mt-16">

          <div className="mb-6 flex items-center gap-3">
            <FileBadge size={19} className="text-emerald-400" />

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-400">
                04 / CONTINUOUS LEARNING
              </p>

              <h2 className="mt-1 text-2xl font-semibold text-zinc-100">
                Certifications & Learning
              </h2>
            </div>
          </div>


          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {certifications.map((certificate) => {
              const CertificateContent = (
                <article className="experience-certificate-card group">

                  <div className="experience-certificate-image">
                    <img
                      src={certificate.image}
                      alt={certificate.imageAlt}
                      loading="lazy"
                    />
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-3">

                    <div>
                      <h3 className="text-sm font-semibold leading-6 text-zinc-100 transition-colors duration-300 group-hover:text-emerald-300">
                        {certificate.title}
                      </h3>

                      <p className="mt-2 text-xs text-zinc-500">
                        {certificate.provider}
                      </p>
                    </div>

                    {certificate.link && (
                      <ExternalLink
                        size={16}
                        className="shrink-0 text-emerald-400"
                      />
                    )}

                  </div>

                </article>
              );

              return certificate.link ? (
                <a
                  key={certificate.title}
                  href={certificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {CertificateContent}
                </a>
              ) : (
                <div key={certificate.title}>
                  {CertificateContent}
                </div>
              );
            })}

          </div>


          {/* Additional Certifications */}
          <div className="experience-learning-card mt-5">

            <div className="flex items-center gap-2">
              <Award size={17} className="text-emerald-400" />

              <h3 className="text-sm font-semibold text-zinc-200">
                Additional Courses & Certifications
              </h3>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">

              {additionalLearning.map((item) => (
                <span
                  key={item}
                  className="experience-tech-tag"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

        </section>


        {/* =====================================
            END NOTE
        ====================================== */}

        <section className="experience-closing-section mt-16">

          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">

            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-emerald-400">
                <Trophy size={14} />
                ALWAYS_MOVING_FORWARD
              </div>

              <h2 className="mt-3 text-xl font-semibold text-zinc-100 sm:text-2xl">
                Building. Learning. Improving.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
                Every experience has contributed to my growth as an engineer,
                and I'm looking forward to building what's next.
              </p>
            </div>

            <a
              href="/Resume.pdf"
              download="SK-Elaf-Ahmed-Resume.pdf"
              className="about-resume-button inline-flex shrink-0 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
            >
              <FileBadge size={16} />
              View Resume
              <ArrowUpRight size={15} />
            </a>

          </div>

        </section>

      </div>

    </main>
  );
};

export default Experience;