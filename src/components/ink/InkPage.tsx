import { useEffect, useRef } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { DrawingBox, InkBottle, Pen, WaxSeal } from "@/components/ink/Props";
import { Written } from "@/components/ink/Written";
import { ABOUT_SKILLS, ABOUT_TEXT } from "@/constants/about.constants";
import { EDUCATION, EXPERIENCES } from "@/constants/experience.constants";
import { SOCIAL_LINKS } from "@/constants/footer.constants";
import { HERO_HEADLINES } from "@/constants/hero.constants";
import { INK_GREETING, INK_STEPS, PROJECT_SKETCHES } from "@/constants/ink.constants";
import { PROFILE } from "@/constants/profile.constants";
import { PROJECTS } from "@/constants/projects.constants";
import { SERVICES } from "@/constants/services.constants";
import { SKILL_CATEGORIES } from "@/constants/skills.constants";
import { startInk } from "@/lib/ink/engine";
import { scrollToSection } from "@/lib/utils";
import type { Project } from "@/types/projects.types";
import "./ink.css";

const FIRST_NAME = PROFILE.name.split(" ")[0];
const INITIALS = PROFILE.name.split(" ").map((word) => word[0]).join("");

const Heading = ({ kicker, text }: { kicker: string; text: string }) => (
  <div className="ink-heading">
    <p className="ink-kicker fades">{kicker}</p>
    <h2><Written text={text} /></h2>
  </div>
);

const ProjectCard = ({ project, sketch }: { project: Project; sketch?: string[] }) => {
  const body = (
    <>
      <span className="ink-tape" aria-hidden />
      {project.image ? (
        <img src={project.image.src} alt={project.image.alt} loading="lazy" />
      ) : (
        <svg viewBox="0 0 200 125" className="ink-sketch" aria-hidden>
          {sketch?.map((d) => <path key={d} d={d} />)}
        </svg>
      )}
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p className="ink-tech">{project.tech.join(", ")}</p>
      {project.link && (
        <span className="ink-card-link">{project.linkLabel ?? "Open it"} <ArrowUpRight aria-hidden /></span>
      )}
    </>
  );
  return (
    <li className="ink-card-slot fades">
      {project.link ? (
        <a className="ink-card" href={project.link} target="_blank" rel="noopener noreferrer">{body}</a>
      ) : (
        <div className="ink-card">{body}</div>
      )}
    </li>
  );
};

/**
 * The notebook look: a fountain pen writes the page, and goes on writing as the
 * visitor scrolls. This is the page as it lies; lib/ink/engine.ts moves the pen.
 */
const InkPage = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => (root.current ? startInk(root.current) : undefined), []);

  return (
    <div ref={root} className="ink-page is-live">
      <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" />
      <a href="#main" className="skip-link">Skip to content</a>
      <Navigation />

      <main id="main" tabIndex={-1}>
        <section id="home" aria-label="Introduction" className="ink-hero">
          <canvas className="ink-doodle" aria-hidden />
          <p className="ink-greeting"><Written text={INK_GREETING} /></p>
          <canvas className="ink-word" role="img" aria-label="portfolio, handwritten" />
          <h1 className="arrives">
            {HERO_HEADLINES.ink.map((line, i) => (
              <span key={i}>
                {line.map((part) => (part.highlight ? <em key={part.text}>{part.text}</em> : part.text))}
              </span>
            ))}
          </h1>
          <p className="ink-subline arrives">
            {PROFILE.role} in {PROFILE.location}. Currently building an enterprise Hospital Information System,
            with 3+ React Native apps live on iOS & Android.
          </p>
          <div className="ink-actions arrives">
            <button className="ink-button" onClick={() => scrollToSection("projects")}>See my work</button>
            <button className="ink-button is-ghost" onClick={() => scrollToSection("contact")}>
              Let's talk <ArrowUpRight aria-hidden />
            </button>
          </div>
          <p className="ink-hint arrives" aria-hidden>
            <span className="for-mouse">psst… draw anywhere up here, then scroll. the pen keeps going ✎</span>
            <span className="for-touch">scroll down. the pen keeps writing ✎</span>
          </p>
          <div className="ink-well arrives">
            <span className="ink-dip-note" aria-hidden>dip me</span>
            <button className="ink-bottle" aria-label="Dip the pen to change the ink color"><InkBottle /></button>
          </div>
          <button className="ink-clear" hidden>clear ✕</button>
          <span className="sr-only" role="status" data-ink-status />
        </section>

        <section id="about" aria-label="About" className="ink-section">
          <Heading kicker="About me" text="Building digital experiences end-to-end." />
          <div className="ink-column">
            <p className="ink-text fades">{ABOUT_TEXT}</p>
            <ul className="ink-pills fades">{ABOUT_SKILLS.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            {PROFILE.resumeUrl && (
              <p className="fades">
                <a className="ink-button is-ghost" href={PROFILE.resumeUrl} download><Download aria-hidden /> Download CV</a>
              </p>
            )}
          </div>
        </section>

        <section id="process" aria-label="Process" className="ink-section">
          <Heading kicker="How I build" text="Talk, sketch, build, launch." />
          <ol className="ink-steps">
            {INK_STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="ink-number" aria-hidden><b>{i + 1}</b></span>
                <div>
                  <h3><Written text={step.title} /></h3>
                  <p className="fades">{step.line}</p>
                </div>
                <DrawingBox drawing={step.drawing} />
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" aria-label="Projects" className="ink-section">
          <Heading kicker="Selected work" text="Built for hospitals, payments and shops." />
          <ul className="ink-cards">
            {PROJECTS.map((project, i) => <ProjectCard key={project.title} project={project} sketch={PROJECT_SKETCHES[i]} />)}
          </ul>
        </section>

        <section id="services" aria-label="Services" className="ink-section">
          <Heading kicker="Services" text="Mobile apps and web portals, end to end." />
          <ul className="ink-services">
            {SERVICES.map((service, i) => (
              <li key={service.title}>
                <DrawingBox drawing={i === 0 ? "phone" : "web"} />
                <h3 className="fades">{service.title}</h3>
                <p className="fades">{service.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" aria-label="Experience" className="ink-section">
          <Heading kicker="Experience" text="Where I've shipped." />
          <ol className="ink-jobs">
            {EXPERIENCES.map((job) => (
              <li key={job.role + job.period} className="fades">
                <span className="ink-stop" aria-hidden />
                <h3>{job.role}, {job.company}</h3>
                <p className="ink-when">{job.period}</p>
                <p>{job.description}</p>
                <ul>{job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </li>
            ))}
            <li className="fades">
              <span className="ink-stop" aria-hidden />
              <h3>{EDUCATION.degree}</h3>
              <p className="ink-when">{EDUCATION.period}, CGPA {EDUCATION.cgpa}</p>
              <p>{EDUCATION.institution}, {EDUCATION.location}</p>
              <p>{EDUCATION.courses.join(", ")}</p>
            </li>
          </ol>
        </section>

        <section id="skills" aria-label="Skills" className="ink-section">
          <Heading kicker="Skills" text="What I build with." />
          <ul className="ink-skills">
            {SKILL_CATEGORIES.map((group) => (
              <li key={group.category}>
                <h3 className="fades"><span>{group.category}</span></h3>
                <p className="fades">{group.skills.map((skill) => skill.name).join(", ")}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" aria-label="Contact" className="ink-section ink-contact">
          <Heading kicker="Contact" text="Tell me what you're building." />
          <p className="ink-text fades">Got a project or role in mind? I read every message.</p>
          <div className="ink-sign-off">
            <a className="ink-button is-large fades" href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Hi ${FIRST_NAME} 👋`)}`}>
              say hi to {FIRST_NAME.toLowerCase()} <ArrowUpRight aria-hidden />
            </a>
            <div className="ink-signature">
              <span className="ink-heart" aria-hidden />
              <WaxSeal initials={INITIALS} />
            </div>
          </div>
          <ul className="ink-links fades">
            <li><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
            {SOCIAL_LINKS.filter((link) => link.label !== "Email").map((link) => (
              <li key={link.label}><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a></li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="ink-footer">
        <span>© {new Date().getFullYear()} {PROFILE.name} · written by hand</span>
        <button onClick={() => scrollToSection("home")}>scroll back up, the pen rewinds ↑</button>
      </footer>

      <svg className="ink-lines" aria-hidden />
      <div className="ink-pen-shadow" aria-hidden><svg viewBox="0 0 44 300"><path d="M7 152 V19 Q7 2 22 2 Q37 2 37 19 V152 L32.5 224 Q34 244 30 258 L22 300 L14 258 Q10 244 11.5 224 Z" /></svg></div>
      <div className="ink-pen" aria-hidden><div><Pen /></div></div>
    </div>
  );
};

export default InkPage;
