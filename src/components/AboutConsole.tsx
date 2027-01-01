import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { Download, Lock } from "lucide-react";
import { ABOUT_SKILLS, ABOUT_TEXT } from "@/constants/about.constants";
import { EXPERIENCES, YEARS_OF_EXPERIENCE } from "@/constants/experience.constants";
import { PROFILE } from "@/constants/profile.constants";

/** "Dec 2022 – May 2023" → 6. Counts both the first and the last month. */
const monthsIn = (period: string) => {
  const [start, end] = period.split("–").map((part) => part.trim());
  const month = (text: string) => {
    const date = text === "Present" ? new Date() : new Date(`1 ${text}`);
    return date.getFullYear() * 12 + date.getMonth();
  };
  return month(end) - month(start) + 1;
};

const Card = ({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) => (
  <section className={`console-card ${className}`}>
    <h3>{title}</h3>
    {children}
  </section>
);

const Results = () => {
  const roles = EXPERIENCES.map((role) => ({ ...role, months: monthsIn(role.period) })).reverse();
  const longest = Math.max(...roles.map((role) => role.months));

  return (
    <>
      <Card title="Experience">
        <p className="console-figure">{YEARS_OF_EXPERIENCE}+ <small>years</small></p>
        <ul className="console-bars">
          {roles.map((role) => (
            <li key={role.company + role.role}>
              <span className="console-bar" style={{ height: `${Math.max(6, (role.months / longest) * 100)}%` }} />
              <span>
                {role.months} mo<span className="sr-only"> as {role.role} at {role.company}</span>
              </span>
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Production bugs">
        <p className="console-figure">30% <small>fewer</small></p>
        <p className="console-note">Through code reviews, modular architecture and better test coverage</p>
        <div className="console-compare" aria-hidden>
          <span style={{ width: "100%" }} />
          <span style={{ width: "70%" }} />
        </div>
      </Card>
      <Card title="Deadlines">
        <p className="console-figure">0 <small>missed</small></p>
        <p className="console-note">Across 5 consecutive Agile sprints</p>
        <div className="console-sprints" aria-hidden>
          {Array.from({ length: 5 }, (_, i) => <span key={i} />)}
        </div>
      </Card>
      <Card title="Apps and impact" className="console-full">
        <dl className="console-impact">
          <div><dd>3+</dd><dt>React Native apps shipped</dt></div>
          <div><dd>~20%</dd><dt>less integration effort per feature</dt></div>
          <div><dd>~25%</dd><dt>lower onboarding drop-off</dt></div>
        </dl>
      </Card>
    </>
  );
};

const Now = () => (
  <>
    <Card title="Building" className="console-rest">
      <p className="console-lead">A Hospital Information System for a live healthcare client</p>
      <p className="console-note">Alongside cross-platform mobile apps with payments, Firebase and REST APIs</p>
    </Card>
    <Card title="Based in">
      <p className="console-lead">{PROFILE.location}</p>
      <p className="console-note">{PROFILE.availability || "Working remotely"}</p>
    </Card>
    {PROFILE.resumeUrl && (
      <Card title="The full story" className="console-full">
        <a href={PROFILE.resumeUrl} download className="project-link">
          Download CV <Download className="w-4 h-4" aria-hidden />
        </a>
      </Card>
    )}
  </>
);

const WhatIDo = () => (
  <>
    <Card title="Start to finish" className="console-wide">
      <p className="console-text">{ABOUT_TEXT}</p>
    </Card>
    <Card title="Areas" className="console-wide">
      <ul className="console-list">
        {ABOUT_SKILLS.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </Card>
  </>
);

const TABS = [
  { name: "Results", Panel: Results },
  { name: "Now", Panel: Now },
  { name: "What I do", Panel: WhatIDo },
];

/**
 * About, as the Beacon theme shows it: an app window inside the eclipse. It holds
 * only highlights; roles, tools and education have their own sections below.
 */
export const AboutConsole = () => {
  const [open, setOpen] = useState(0);
  const id = useId();
  const { Panel } = TABS[open];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (open + step + TABS.length) % TABS.length;
    setOpen(next);
    event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus();
  };

  return (
    <div className="console-section">
      <h2>Building digital experiences end-to-end.</h2>

      <div className="console">
        <div className="console-chrome" aria-hidden>
          <span className="console-lights"><i /><i /><i /></span>
          <span className="console-address"><Lock className="w-3 h-3" /> ankkit.cv</span>
        </div>
        <div className="console-body">
          <div role="tablist" aria-label="About Ankit" className="console-tabs" onKeyDown={onKeyDown}>
            {TABS.map((tab, i) => (
              <button
                key={tab.name}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-controls={`${id}-panel`}
                aria-selected={i === open}
                tabIndex={i === open ? 0 : -1}
                onClick={() => setOpen(i)}
              >
                {tab.name}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${open}`} className="console-grid">
            <Panel />
          </div>
        </div>
      </div>
    </div>
  );
};
