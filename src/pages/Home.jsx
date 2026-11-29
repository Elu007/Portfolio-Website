import { useEffect, useState } from "react";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiDownload, FiArrowUpRight } from "react-icons/fi";

import "./Home.css";

const skills = [
  "Angular",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "RAG & AI",
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sk-elaf-ahmed-bb85b0210/",
    Icon: FaLinkedin,
    color: "hover:text-[#0A66C2]",
  },
  {
    name: "X",
    href: "https://x.com/SkElafAhmed1",
    Icon: FaXTwitter,
    color: "hover:text-white",
  },
  {
    name: "GitHub",
    href: "https://github.com/Elu007",
    Icon: FaGithub,
    color: "hover:text-white",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/ig__sea",
    Icon: FaInstagram,
    color: "hover:text-[#E4405F]",
  },
];

const Home = () => {

  const [terminalText, setTerminalText] = useState({
    boot: "",
    initialization: "",
    identity: "",
    experience: "",
    specialization: "",
    skillsCommand: "",
    focusCommand: "",
    focusDescription: "",
    missionLabel: "",
    missionQuote: "",
    ready: "",
  });

  const [activeTypingKey, setActiveTypingKey] = useState(null);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [terminalReady, setTerminalReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers = new Set();

    // Delay helper with cleanup support
    const wait = (duration) =>
      new Promise((resolve) => {
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          resolve();
        }, duration);

        timers.add(timer);
      });

    // Character-by-character typing engine
    const typeLine = async (key, text, speed = 30) => {
      if (cancelled) return;

      setActiveTypingKey(key);

      for (let i = 1; i <= text.length; i++) {
        if (cancelled) return;

        setTerminalText((previous) => ({
          ...previous,
          [key]: text.slice(0, i),
        }));

        // Slight pauses at punctuation for a natural typing rhythm
        const currentCharacter = text[i - 1];
        const delay =
          currentCharacter === "." || currentCharacter === ","
            ? speed + 100
            : speed;

        await wait(delay);
      }

      if (!cancelled) {
        setActiveTypingKey(null);
      }
    };

    const runBootSequence = async () => {
      // Initial delay
      await wait(400);

      // 1. System boot
      await typeLine("boot", "system.boot()", 48);
      await wait(350);

      // 2. Initialize developer profile
      await typeLine(
        "initialization",
        "initializing developer_profile...",
        32
      );
      await wait(300);

      // 3. Developer identity
      await typeLine(
        "identity",
        "identity: Full Stack AI Developer",
        30
      );
      await wait(180);

      // 4. Experience
      await typeLine(
        "experience",
        "experience: 2+ years",
        32
      );
      await wait(180);

      // 5. Specialization
      await typeLine(
        "specialization",
        "specialization: Web Development + AI Integration",
        27
      );
      await wait(450);

      // 6. Load technology stack
      await typeLine(
        "skillsCommand",
        "tech_stack.load()",
        38
      );

      await wait(350);

      if (cancelled) return;
      setSkillsVisible(true);

      await wait(650);

      // 7. Current focus
      await typeLine(
        "focusCommand",
        "current_focus:",
        38
      );
      await wait(250);

      await typeLine(
        "focusDescription",
        "Developing scalable web applications and integrating intelligent AI solutions into real-world products.",
        18
      );

      await wait(450);

      // 8. Personal mission
      await typeLine(
        "missionLabel",
        "// MY_MISSION",
        42
      );
      await wait(250);

      await typeLine(
        "missionQuote",
        "I code to make the internet a better place.",
        35
      );

      await wait(450);

      // 9. Terminal ready
      await typeLine(
        "ready",
        "ready_to_build",
        55
      );

      if (!cancelled) {
        setTerminalReady(true);
        setActiveTypingKey(null);
      }
    };

    // Respect users who prefer reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setTerminalText({
        boot: "system.boot()",
        initialization: "initializing developer_profile...",
        identity: "identity: Full Stack AI Developer",
        experience: "experience: 2+ years",
        specialization: "specialization: Web Development + AI Integration",
        skillsCommand: "tech_stack.load()",
        focusCommand: "current_focus:",
        focusDescription:
          "Developing scalable web applications and integrating intelligent AI solutions into real-world products.",
        missionLabel: "// MY_MISSION",
        missionQuote: "I code to make the internet a better place.",
        ready: "ready_to_build",
      });

      setSkillsVisible(true);
      setTerminalReady(true);
    } else {
      runBootSequence();
    }

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return (
    <main className="home-page relative isolate min-h-[calc(100vh-4rem)] overflow-hidden text-white">

      {/* Background Effects */}
      <div className="home-grid-overlay pointer-events-none absolute inset-0" />

      <div className="home-glow home-glow-left pointer-events-none absolute" />
      <div className="home-glow home-glow-right pointer-events-none absolute" />

      {/* Hero Section */}
      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:py-16">

        {/* LEFT SIDE: PROFILE AND INTRODUCTION */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

          {/* Profile Image */}
          <div className="profile-wrapper flex flex-col items-center lg:items-start">

            <div className="profile-ring">
              <div className="profile-ring-inner">

                {/* Hover over this image to switch portraits */}
                <button
                  type="button"
                  className="profile-photo"
                  aria-label="View developer working at a desk"
                >
                  {/* Default Profile Image */}
                  <img
                    src="/images/profile11.png"
                    alt="SK Elaf Ahmed"
                    className="profile-image profile-image-default"
                  />

                  {/* Image displayed on hover */}
                  <img
                    src="/images/developer-at-desk.png"
                    alt="Developer working on a laptop at a desk"
                    className="profile-image profile-image-hover"
                  />
                </button>

              </div>
            </div>

            <span className="profile-hint mt-3">
              <span className="profile-hint-dot" />
              HOVER TO SEE ME BUILD
            </span>

          </div>

          {/* Name and Designation */}
          <div className="mt-7 w-full">

            <p className="mb-3 flex items-center justify-center gap-2 font-mono text-xs tracking-[0.2em] text-emerald-400 lg:justify-start">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              SOFTWARE ENGINEER
            </p>

            <h1 className="hero-name text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">
              SK Elaf Ahmed<span className="text-emerald-400">.</span>
            </h1>

            <h2 className="mt-3 text-xl font-semibold text-zinc-300 sm:text-2xl">
              Full Stack AI Developer
            </h2>

            {/* Experience */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/6 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-xs text-emerald-300">
                2+ Years of Experience
              </span>
            </div>

            <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-zinc-400 lg:mx-0">
              I build impactful digital experiences and AI-powered applications that turn ideas into reality.
            </p>

          </div>



          {/* Resume + Social Media */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-start">

            {/* Download Resume */}
            <a
              href="/Resume.pdf"
              download="SK-Elaf-Ahmed-Resume.pdf"
              className="resume-button group inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
            >
              <FiDownload size={16} />
              Download Resume
              <FiArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            {/* Social Media */}
            <div id="social-links" className="flex flex-wrap items-center gap-3">
              <span className="mr-1 text-sm font-medium text-zinc-400">
                Connect with me
              </span>

              {socialLinks.map(({ name, href, Icon, color }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${name} profile`}
                  title={name}
                  className={`social-link ${color}`}
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>

          </div>

        </div>


        {/* RIGHT SIDE: TERMINAL */}
        <div className="terminal-container w-full">

          <div className="terminal-window">

            {/* Terminal Header */}
            <div className="ml-auto mr-2 flex shrink-0 items-center gap-1.5 pl-3">
              <span
                className={`h-2 w-2 rounded-full ${terminalReady ? "bg-emerald-400" : "bg-yellow-400"
                  }`}
              />

              <span className="font-mono text-[9px] tracking-wider text-emerald-400">
                {terminalReady ? "ONLINE" : "BOOTING"}
              </span>
            </div>

            {/* Terminal Body */}

            <div className="terminal-body">

              {/* 1. System Boot */}
              {terminalText.boot && (
                <div className="terminal-command terminal-reveal">
                  <span className="terminal-prompt">❯</span>
                  <span>{terminalText.boot}</span>

                  {activeTypingKey === "boot" && (
                    <span className="terminal-cursor" />
                  )}
                </div>
              )}

              {/* 2. Initialization */}
              {terminalText.initialization && (
                <div className="terminal-command terminal-muted terminal-reveal">
                  <span className="terminal-prompt">❯</span>
                  <span>{terminalText.initialization}</span>

                  {activeTypingKey === "initialization" && (
                    <span className="terminal-cursor" />
                  )}
                </div>
              )}

              {/* 3. Developer Identity */}
              {terminalText.identity && (
                <div className="terminal-info terminal-reveal">
                  <span className="terminal-prompt">❯</span>

                  <span className="terminal-key">
                    {terminalText.identity.slice(0, "identity:".length)}
                  </span>

                  <span className="text-emerald-300">
                    {terminalText.identity.slice("identity:".length)}
                  </span>

                  {activeTypingKey === "identity" && (
                    <span className="terminal-cursor" />
                  )}
                </div>
              )}

              {/* 4. Experience */}
              {terminalText.experience && (
                <div className="terminal-info terminal-reveal">
                  <span className="terminal-prompt">❯</span>

                  <span className="terminal-key">
                    {terminalText.experience.slice(0, "experience:".length)}
                  </span>

                  <span className="text-zinc-300">
                    {terminalText.experience.slice("experience:".length)}
                  </span>

                  {activeTypingKey === "experience" && (
                    <span className="terminal-cursor" />
                  )}
                </div>
              )}

              {/* 5. Specialization */}
              {terminalText.specialization && (
                <div className="terminal-info terminal-reveal">
                  <span className="terminal-prompt">❯</span>

                  <span className="terminal-key">
                    {terminalText.specialization.slice(0, "specialization:".length)}
                  </span>

                  <span className="text-zinc-300">
                    {terminalText.specialization.slice("specialization:".length)}
                  </span>

                  {activeTypingKey === "specialization" && (
                    <span className="terminal-cursor" />
                  )}
                </div>
              )}

              {/* 6. Technology Stack */}
              {terminalText.skillsCommand && (
                <div className="terminal-reveal">
                  <div className="terminal-divider" />

                  <div className="terminal-command">
                    <span className="terminal-prompt">❯</span>
                    <span>{terminalText.skillsCommand}</span>

                    {activeTypingKey === "skillsCommand" && (
                      <span className="terminal-cursor" />
                    )}
                  </div>

                  {skillsVisible && (
                    <div className="terminal-skills terminal-reveal">
                      {skills.map((skill) => (
                        <span key={skill} className="terminal-skill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 7. Current Focus */}
              {terminalText.focusCommand && (
                <div className="terminal-reveal">

                  <div className="terminal-divider terminal-divider-compact" />

                  <div className="terminal-info">
                    <span className="terminal-prompt">❯</span>
                    <span>{terminalText.focusCommand}</span>

                    {activeTypingKey === "focusCommand" && (
                      <span className="terminal-cursor" />
                    )}
                  </div>

                  {terminalText.focusDescription && (
                    <p className="mt-1 pl-5 text-xs leading-5 text-zinc-400 terminal-reveal">
                      {terminalText.focusDescription}

                      {activeTypingKey === "focusDescription" && (
                        <span className="terminal-cursor ml-1" />
                      )}
                    </p>
                  )}

                </div>
              )}

              {/* 8. Personal Mission */}
              {terminalText.missionLabel && (
                <div className="terminal-quote terminal-quote-compact terminal-reveal">

                  <p className="font-mono text-[10px] tracking-[0.15em] text-emerald-500">
                    {terminalText.missionLabel}

                    {activeTypingKey === "missionLabel" && (
                      <span className="terminal-cursor ml-1" />
                    )}
                  </p>

                  {terminalText.missionQuote && (
                    <p className="mt-1.5 text-sm font-medium leading-5 text-zinc-100">
                      "{terminalText.missionQuote}"

                      {activeTypingKey === "missionQuote" && (
                        <span className="terminal-cursor ml-1" />
                      )}
                    </p>
                  )}

                  {terminalText.missionQuote.length ===
                    "I code to make the internet a better place.".length && (
                      <p className="mt-1 text-[11px] leading-4 text-zinc-500 terminal-reveal">
                        Turning ideas into reality, one line of code at a time.
                      </p>
                    )}

                </div>
              )}

              {/* 9. Terminal Ready */}
              {terminalText.ready && (
                <div className="terminal-footer terminal-reveal">

                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="text-emerald-400">
                      root@elaf:~$
                    </span>

                    <span className="text-zinc-300">
                      {terminalText.ready}
                    </span>

                    {activeTypingKey === "ready" && (
                      <span className="terminal-cursor" />
                    )}
                  </div>

                  <span className="font-mono text-[9px] text-zinc-600">
                    STATUS: {terminalReady ? "OPERATIONAL" : "INITIALIZING"}
                  </span>

                </div>
              )}

            </div>

          </div>

          {/* Terminal Bottom Decoration */}
          <div className="terminal-caption mt-4 flex items-center justify-between px-2 font-mono text-[10px] tracking-wider text-zinc-600">
            <span>DEVELOPMENT_ENVIRONMENT</span>
            <span>VERSION_2026.11</span>
          </div>

        </div>

      </section>

    </main>
  );
};

export default Home;