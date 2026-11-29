import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Download,
  GraduationCap,
  Code2,
  BrainCircuit,
  Award,
  MapPin,
  BookOpen,
} from "lucide-react";

import "./About.css";

const interests = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    description:
      "Creating responsive, intuitive interfaces with Angular, React, TypeScript and modern styling techniques.",
    tag: "UI / UX DEVELOPMENT",
  },
  {
    icon: BookOpen,
    title: "Full Stack Development",
    description:
      "Building complete applications by connecting frontend experiences with APIs, backend services and databases.",
    tag: "END-TO-END DEVELOPMENT",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Applications",
    description:
      "Exploring practical AI integrations, embeddings, semantic search and RAG-powered document experiences.",
    tag: "GENERATIVE AI",
  },
];

const quickFacts = [
  { value: "8.82", label: "B.Tech DGPA" },
  { value: "2024", label: "Graduation year" },
  { value: "2nd", label: "College Hackathon" },
];

const About = () => {
  return (
    <main className="about-page relative isolate min-h-[calc(100vh-4rem)] overflow-hidden text-white">

      {/* Background Effects */}
      <div className="about-grid-overlay absolute inset-0 pointer-events-none" />
      <div className="about-glow about-glow-one absolute pointer-events-none" />
      <div className="about-glow about-glow-two absolute pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">

        {/* =====================================
            INTRODUCTION / HERO
        ====================================== */}

        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">

          {/* Left: Introduction */}
          <div className="about-intro">

            <div className="mb-5 flex items-center gap-3">
              <span className="about-status-dot" />
              <span className="font-mono text-xs tracking-[0.2em] text-emerald-400">
                01 / ABOUT_ME
              </span>
            </div>

            <h1 className="about-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Beyond the
              <br />
              <span className="about-gradient-text">
                Lines of Code.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
              Hello, I'm <span className="font-semibold text-zinc-100">Elaf</span>,
              a software engineer based in Kolkata, India. I enjoy transforming
              ideas into meaningful digital experiences through web development,
              problem-solving and artificial intelligence.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
              My journey into technology started during my college years,
              where I explored programming and web development alongside my
              Electronics and Communication Engineering studies. I was also
              involved in the Robotics and Innovation Centre, which helped
              expand my curiosity beyond traditional software development.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
              Over time, my interest evolved towards building complete web
              applications, integrating APIs and exploring how AI can make
              software more useful and intelligent. I enjoy learning new
              technologies and turning what I learn into practical projects.
            </p>

            {/* Personal Information */}
            <div className="mt-7 flex flex-wrap items-center gap-3">

              <div className="about-info-chip">
                <MapPin size={14} />
                Kolkata, India
              </div>

              <div className="about-info-chip">
                <GraduationCap size={15} />
                B.Tech Graduate · 2024
              </div>

            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">

              <a
                href="/Resume.pdf"
                download="SK-Elaf-Ahmed-Resume.pdf"
                className="about-resume-button group inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
              >
                <Download size={16} />
                Download Resume
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <Link
                to="/experience"
                className="about-secondary-button group inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-zinc-300"
              >
                Explore Experience
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

            </div>

          </div>

          {/* Right: Existing Profile Image */}
          <div className="about-image-section flex flex-col items-center justify-center">

            <div className="about-image-card relative">

              <div className="about-image-glow" />

              <div className="about-image-frame">
                <div className="about-image-inner">
                  <img
                    src="/images/profile2.png"
                    alt="SK Elaf Ahmed"
                    className="about-profile-image"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Image Label */}
              <div className="about-image-label">
                <span className="about-status-dot" />
                <span>BEYOND_THE_SCREEN</span>
              </div>

              {/* Decorative Badge */}
              <div className="about-image-badge">
                <Code2 size={17} />
                <span>Developer</span>
              </div>

            </div>

            <div className="mt-7 flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-zinc-600">
              <span className="text-emerald-400">{"<"}</span>
              BUILD · LEARN · REPEAT
              <span className="text-emerald-400">{"/>"}</span>
            </div>

          </div>

        </section>


        {/* =====================================
            QUICK FACTS
        ====================================== */}

        <section className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {quickFacts.map((fact, index) => (
            <div
              key={fact.label}
              className="about-stat-card"
            >

              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-widest text-zinc-500">
                  0{index + 1} / HIGHLIGHT
                </span>

                <span className="about-stat-dot" />
              </div>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-zinc-100">
                {fact.value}
                {index === 0 && (
                  <span className="ml-1 text-base font-medium text-emerald-400">
                    / 10
                  </span>
                )}
              </h3>

              <p className="mt-1 text-xs text-zinc-500">
                {fact.label}
              </p>

            </div>
          ))}

        </section>


        {/* =====================================
            EDUCATION
        ====================================== */}

        <section className="mt-16">

          <div className="mb-6 flex items-center gap-3">
            <GraduationCap size={21} className="text-emerald-400" />

            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-400">
                02 / EDUCATION
              </p>

              <h2 className="mt-1 text-2xl font-semibold text-zinc-100">
                Academic Background
              </h2>
            </div>
          </div>

          <div className="about-education-card">

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

              <div className="flex items-start gap-4">

                <div className="about-education-icon">
                  <GraduationCap size={25} />
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-wider text-emerald-400">
                    BACHELOR'S DEGREE
                  </span>

                  <h3 className="mt-2 text-lg font-semibold text-zinc-100 sm:text-xl">
                    Electronics and Communication Engineering
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Ramkrishna Mahato Government Engineering College
                  </p>
                </div>

              </div>

              <div className="flex flex-wrap gap-3 sm:flex-col sm:items-end">

                <span className="about-info-chip">
                  <BookOpen size={14} />
                  2020 – 2024
                </span>

                <span className="about-info-chip">
                  <Award size={14} />
                  DGPA: 8.82
                </span>

              </div>

            </div>

            <div className="about-education-footer mt-6 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] text-zinc-500">
                UNDERGRADUATE EDUCATION
              </span>

              <span className="font-mono text-[10px] text-emerald-400">
                COMPLETED
              </span>
            </div>

          </div>

        </section>


        {/* =====================================
            AREAS OF INTEREST
        ====================================== */}

        <section className="mt-16">

          <div className="mb-6">
            <p className="font-mono text-[10px] tracking-[0.2em] text-emerald-400">
              03 / WHAT I DO
            </p>

            <h2 className="mt-2 text-2xl font-semibold text-zinc-100">
              Areas I'm passionate about
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
              The areas where I enjoy building, experimenting and continuously
              developing my technical skills.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {interests.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="about-interest-card group"
                >

                  <div className="flex items-center justify-between">

                    <div className="about-interest-icon">
                      <Icon size={21} />
                    </div>

                    <span className="font-mono text-[10px] text-zinc-600">
                      0{index + 1}
                    </span>

                  </div>

                  <h3 className="mt-6 text-base font-semibold text-zinc-100 transition-colors duration-300 group-hover:text-emerald-300">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {item.description}
                  </p>

                  <div className="mt-6 border-t border-white/[0.07] pt-4">
                    <span className="font-mono text-[9px] tracking-[0.15em] text-emerald-500/80">
                      {item.tag}
                    </span>
                  </div>

                </article>
              );
            })}

          </div>

        </section>


        {/* =====================================
            CLOSING STATEMENT
        ====================================== */}

        <section className="about-closing-section mt-16">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-emerald-400">
                <span className="about-status-dot" />
                ALWAYS_LEARNING
              </div>

              <h2 className="mt-3 text-xl font-semibold text-zinc-100 sm:text-2xl">
                The journey doesn't stop here.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
                Every project is an opportunity to learn something new,
                solve a problem and build something meaningful.
              </p>
            </div>

            <Link
              to="/projects"
              className="about-secondary-button group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-zinc-300"
            >
              Explore My Projects
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

          </div>

        </section>

      </div>

    </main>
  );
};

export default About;