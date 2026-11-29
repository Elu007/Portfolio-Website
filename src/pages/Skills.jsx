import {
  SiAngular,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiMongodb,
  SiJsonwebtokens,
  SiGit,
  SiGithub,
  SiGitlab,
  SiPostman,
  SiVercel,
  SiLinux,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { VscCode } from "react-icons/vsc";

import {
  Code2,
  Server,
  Braces,
  BrainCircuit,
  Wrench,
  Database,
  Workflow,
  ShieldCheck,
  Network,
  Search,
  Sparkles,
  Bot,
  Blocks,
  TrendingUp,
  PenTool,
  Wallet,
} from "lucide-react";

import "./Skills.css";


/* =========================================
   SKILL DATA
========================================= */

const skillCategories = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Code2,
    skills: [
      { name: "Angular", icon: SiAngular, color: "#DD0031" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
    ],
  },

  {
    id: "backend",
    number: "02",
    title: "Backend & Databases",
    description: "Developing APIs, backend services and data-driven applications.",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#E5E7EB" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "SQL", icon: Database, color: "#38BDF8" },
      { name: "REST APIs", icon: Workflow, color: "#34D399" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#FB7185" },
    ],
  },

  {
    id: "languages",
    number: "03",
    title: "Programming Languages",
    description: "Languages used across application development and programming.",
    icon: Braces,
    skills: [
      { name: "Java", icon: DiJava, color: "#ED8B00" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    ],
  },

  {
    id: "ai",
    number: "04",
    title: "AI & Integration",
    description: "Exploring AI capabilities and building intelligent applications.",
    icon: BrainCircuit,
    skills: [
      { name: "RAG", icon: BrainCircuit, color: "#34D399" },
      { name: "Embeddings", icon: Network, color: "#60A5FA" },
      { name: "Semantic Search", icon: Search, color: "#A78BFA" },
      { name: "Prompt Engineering", icon: Sparkles, color: "#FBBF24" },
      { name: "GenAI APIs", icon: Bot, color: "#34D399" },
      { name: "Chatbot Integration", icon: Workflow, color: "#38BDF8" },
    ],
  },

  {
    id: "tools",
    number: "05",
    title: "Tools & DevOps",
    description: "Development tools, version control and deployment workflows.",
    icon: Wrench,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#F4F4F5" },
      { name: "GitLab CI", icon: SiGitlab, color: "#FC6D26" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "VS Code", icon: VscCode, color: "#007ACC" },
    ],
  },
];


/* =========================================
   PERSONAL INTERESTS
========================================= */

const interests = [
  {
    title: "Blockchain",
    description:
      "Exploring decentralized technologies, blockchain ecosystems and their real-world applications.",
    icon: Blocks,
    color: "#60A5FA",
    label: "TECHNOLOGY",
  },
  {
    title: "Finance & Stock Market",
    description:
      "Following financial markets, company fundamentals, IPOs and investment research.",
    icon: TrendingUp,
    color: "#34D399",
    label: "FINANCE",
  },
  {
    title: "Technical Writing",
    description:
      "Simplifying technical concepts and creating educational content around technology.",
    icon: PenTool,
    color: "#A78BFA",
    label: "CONTENT CREATION",
  },
];


/* =========================================
   SKILL CARD COMPONENT
========================================= */

const SkillCategoryCard = ({ category }) => {
  const CategoryIcon = category.icon;

  return (
    <article className="skill-category-card">

      {/* Category Header */}
      <div className="skill-category-header">

        <div className="skill-category-icon">
          <CategoryIcon size={21} />
        </div>

        <div className="min-w-0 flex-1">

          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-zinc-100 sm:text-lg">
              {category.title}
            </h2>

            <span className="font-mono text-[9px] text-zinc-600">
              {category.number}
            </span>
          </div>

          <p className="mt-1 text-xs leading-5 text-zinc-500">
            {category.description}
          </p>

        </div>

      </div>


      {/* Technology Chips */}
      <div className="skill-items">

        {category.skills.map((skill) => {
          const SkillIcon = skill.icon;

          return (
            <div
              key={skill.name}
              className="skill-pill"
              title={skill.name}
            >

              <span
                className="skill-pill-icon"
                style={{ color: skill.color }}
                aria-hidden="true"
              >
                <SkillIcon size={19} />
              </span>

              <span className="skill-pill-name">
                {skill.name}
              </span>

            </div>
          );
        })}

      </div>

    </article>
  );
};


/* =========================================
   INTEREST CARD COMPONENT
========================================= */

const InterestCard = ({ interest }) => {
  const InterestIcon = interest.icon;

  return (
    <article className="interest-card group">

      <div className="flex items-center justify-between">

        <div
          className="interest-icon-box"
          style={{ "--interest-color": interest.color }}
        >
          <InterestIcon size={23} />
        </div>

        <span className="font-mono text-[9px] tracking-wider text-zinc-600">
          {interest.label}
        </span>

      </div>

      <h3 className="mt-5 text-base font-semibold text-zinc-100 transition-colors duration-300 group-hover:text-emerald-300">
        {interest.title}
      </h3>

      <p className="mt-2 text-xs leading-6 text-zinc-400">
        {interest.description}
      </p>

    </article>
  );
};


/* =========================================
   MAIN SKILLS PAGE
========================================= */

const Skills = () => {
  return (
    <main className="skills-page relative isolate min-h-[calc(100vh-4rem)] overflow-hidden text-white">

      {/* Background Effects */}
      <div className="skills-grid-overlay absolute inset-0 pointer-events-none" />

      <div className="skills-glow skills-glow-left absolute pointer-events-none" />
      <div className="skills-glow skills-glow-right absolute pointer-events-none" />


      <div className="relative z-10 mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">

        {/* =====================================
            PAGE HEADING
        ====================================== */}

        <header className="skills-page-header mb-12 text-center">

          <div className="mb-4 flex items-center justify-center gap-2">

            <span className="skills-status-dot" />

            <span className="font-mono text-[10px] tracking-[0.2em] text-emerald-400">
              01 / TECHNICAL_EXPERTISE
            </span>

          </div>

          <h1 className="skills-main-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Skills<span className="text-emerald-400">.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            Technologies, frameworks and tools I've worked with
            while building modern web applications and exploring AI.
          </p>

        </header>


        {/* =====================================
            TECHNICAL SKILLS
        ====================================== */}

        <section aria-label="Technical skills">

          <div className="mb-6 flex items-center justify-between gap-3">

            <div className="flex items-center gap-2">
              <Code2 size={18} className="text-emerald-400" />

              <h2 className="font-mono text-xs tracking-[0.15em] text-zinc-300">
                TECH_STACK
              </h2>
            </div>

            <span className="font-mono text-[10px] text-zinc-600">
              05 CATEGORIES
            </span>

          </div>


          <div className="skills-category-grid">

            {skillCategories.map((category) => (
              <SkillCategoryCard
                key={category.id}
                category={category}
              />
            ))}

          </div>

        </section>


        {/* =====================================
            PERSONAL INTERESTS
        ====================================== */}

        <section className="mt-16" aria-label="Personal interests">

          <div className="mb-6">

            <div className="flex items-center gap-2">
              <Wallet size={19} className="text-emerald-400" />

              <h2 className="font-mono text-xs tracking-[0.15em] text-zinc-300">
                BEYOND_DEVELOPMENT
              </h2>
            </div>

            <h3 className="mt-2 text-2xl font-semibold text-zinc-100">
              Personal Interests
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
              Areas outside everyday development that keep me curious,
              creative and continuously learning.
            </p>

          </div>


          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {interests.map((interest) => (
              <InterestCard
                key={interest.title}
                interest={interest}
              />
            ))}

          </div>

        </section>


        {/* =====================================
            CLOSING SECTION
        ====================================== */}

        <section className="skills-closing-section mt-16">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-emerald-400">
                <span className="skills-status-dot" />
                CONSTANTLY_EVOLVING
              </div>

              <h2 className="mt-3 text-xl font-semibold text-zinc-100 sm:text-2xl">
                Always learning, always building.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
                Exploring new technologies and finding better ways
                to turn ideas into practical solutions.
              </p>

            </div>

            <a
              href="/Resume.pdf"
              download="SK-Elaf-Ahmed-Resume.pdf"
              className="skills-resume-button inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
            >
              <Code2 size={16} />
              View My Resume
            </a>

          </div>

        </section>

      </div>

    </main>
  );
};

export default Skills;