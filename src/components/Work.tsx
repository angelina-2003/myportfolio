import { MdArrowOutward } from "react-icons/md";
import "./styles/Work.css";

const projects = [
  {
    title: "Focus Rooms",
    href: "https://focusonit.online",
    tagline: "Accountability works better when someone's watching.",
    description:
      "Focus Rooms drops you into a live virtual co-working session with real people — and if you switch tabs, everyone knows.",
    underTheHood:
      "Async FastAPI with SQLAlchemy + asyncpg so the WebSocket server never blocks on database calls — every room event broadcasts instantly.",
    stack: ["FastAPI", "WebSockets", "PostgreSQL", "SQLAlchemy (async)", "Google OAuth", "React", "Render", "Vercel"],
  },
  {
    title: "BlogApp",
    href: null,
    tagline: "Writing is better when it goes somewhere.",
    description:
      "A full-stack publishing platform with community feeds, post tagging, search, and user profiles — built end to end, from the Django REST API to the React frontend. No fluff, just the fundamentals done properly.",
    underTheHood:
      "DRF serializers and ModelViewSets handling the full CRUD layer, with JWT auth protecting write operations across the API.",
    stack: ["Django", "DRF", "PostgreSQL", "React", "JWT Auth"],
  },
  {
    title: "Prepfully",
    href: "https://prepfully.co",
    tagline: "Most people don't practise interviews until it's too late.",
    description:
      "Prepfully gives you an AI interviewer that asks real questions, listens to your answers, and tells you exactly where you fumbled — before the actual interview. Powered by the Claude API, live and used by real people.",
    underTheHood:
      "Claude API drives dynamic question generation and structured feedback evaluation, with Clerk handling auth so the backend stays stateless.",
    stack: ["FastAPI", "PostgreSQL", "Claude API", "Clerk", "Render", "Vercel"],
  },
];

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="project-cards">
          {projects.map((project, index) => {
            const CardWrapper = project.href ? "a" : "div";
            const linkProps = project.href
              ? {
                  href: project.href,
                  target: "_blank" as const,
                  rel: "noopener noreferrer",
                  "data-cursor": "disable",
                }
              : {};

            return (
              <CardWrapper
                key={index}
                className={`project-card${project.href ? " project-card-link" : ""}`}
                {...linkProps}
              >
                <div className="project-card-header">
                  <span className="project-number">0{index + 1}</span>
                  <div className="project-title-row">
                    <h4>{project.title}</h4>
                    {project.href && (
                      <MdArrowOutward className="project-arrow-icon" />
                    )}
                  </div>
                </div>

                <p className="project-tagline">{project.tagline}</p>
                <p className="project-description">{project.description}</p>

                <div className="project-hood">
                  <span className="project-hood-label">Under the hood</span>
                  <p>{project.underTheHood}</p>
                </div>

                <div className="project-stack">
                  {project.stack.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Work;
