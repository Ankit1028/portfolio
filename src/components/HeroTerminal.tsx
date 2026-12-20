/**
 * Cybercore hero card: a small terminal that answers questions about Ankit.
 * Commands can be typed or tapped, and answers come from src/constants.
 */
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { PROFILE } from "@/constants/profile.constants";
import { EXPERIENCES, YEARS_OF_EXPERIENCE } from "@/constants/experience.constants";
import { PROJECTS } from "@/constants/projects.constants";
import { SKILL_CATEGORIES } from "@/constants/skills.constants";
import { SOCIAL_LINKS } from "@/constants/footer.constants";

interface Entry {
  id: number;
  command?: string;
  output: ReactNode;
}

const LINK = "text-lime underline underline-offset-4 hover:text-white";
const QUICK_COMMANDS = ["about", "projects", "skills", "resume", "contact"];

const SectionLink = ({ id, children }: { id: string; children: ReactNode }) => (
  <button
    type="button"
    className={LINK}
    onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
  >
    {children}
  </button>
);

const COMMANDS: Record<string, { help: string; run: () => ReactNode }> = {
  about: {
    help: "who I am",
    run: () => (
      <>
        <p>{PROFILE.name}, {PROFILE.role}. {PROFILE.location}.</p>
        <p>{YEARS_OF_EXPERIENCE}+ years building web portals and mobile apps.</p>
        <p>Now: {EXPERIENCES[0].role} at {EXPERIENCES[0].company}.</p>
      </>
    ),
  },
  projects: {
    help: "things I've built",
    run: () => (
      <>
        {PROJECTS.map((p, i) => (
          <p key={p.title}><span className="text-lime">{i + 1}.</span> {p.title}</p>
        ))}
        <SectionLink id="projects">See the details</SectionLink>
      </>
    ),
  },
  skills: {
    help: "what I work with",
    run: () => (
      <>
        {SKILL_CATEGORIES.map((c) => (
          <p key={c.category}>
            <span className="text-lime">{c.category}:</span> {c.skills.map((s) => s.name).join(", ")}
          </p>
        ))}
      </>
    ),
  },
  experience: {
    help: "where I've worked",
    run: () => (
      <>
        {EXPERIENCES.map((e) => (
          <p key={`${e.role}-${e.period}`}>
            <span className="text-lime">{e.period}</span> {e.role}, {e.company}
          </p>
        ))}
        <SectionLink id="experience">See the details</SectionLink>
      </>
    ),
  },
  resume: {
    help: "download my CV",
    run: () =>
      PROFILE.resumeUrl ? (
        <a href={PROFILE.resumeUrl} download className={LINK}>Download my CV (PDF)</a>
      ) : (
        <p>No CV online right now. Try contact instead.</p>
      ),
  },
  contact: {
    help: "get in touch",
    run: () => (
      <>
        {SOCIAL_LINKS.map((l) => (
          <p key={l.label}>
            <a
              href={l.href}
              className={LINK}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {l.label}
            </a>
          </p>
        ))}
        <SectionLink id="contact">Open the contact form</SectionLink>
      </>
    ),
  },
  clear: { help: "wipe the screen", run: () => null },
};

const helpOutput = (
  <>
    {["help", ...Object.keys(COMMANDS)].map((name) => (
      <p key={name}>
        <span className="text-lime inline-block w-24">{name}</span>
        {name === "help" ? "show this list" : COMMANDS[name].help}
      </p>
    ))}
  </>
);

const answer = (command: string): ReactNode => {
  if (command === "help") return helpOutput;
  if (command === "sudo hire ankit") {
    return <p>Permission granted. <SectionLink id="contact">Make it official</SectionLink></p>;
  }
  if (Object.prototype.hasOwnProperty.call(COMMANDS, command)) return COMMANDS[command].run();
  return <p>Command not found: {command}. Type help to see what works.</p>;
};

const WELCOME: Entry = {
  id: 0,
  output: (
    <>
      <p>Connected. Ask me anything.</p>
      <p className="text-white/70">Type a command or tap one below. Try help.</p>
    </>
  ),
};

export const HeroTerminal = () => {
  const [entries, setEntries] = useState<Entry[]>([WELCOME]);
  const [value, setValue] = useState("");
  const nextId = useRef(1);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);

  // Show the newest command at the top of the log, so long answers start at the beginning
  useEffect(() => {
    const log = logRef.current;
    const last = log?.lastElementChild as HTMLElement | null;
    if (log && last && entries.length > 1) log.scrollTop = last.offsetTop - 16;
  }, [entries]);

  const run = (raw: string) => {
    const command = raw.trim().replace(/\s+/g, " ").toLowerCase();
    if (!command) return;
    history.current.push(command);
    historyIndex.current = history.current.length;
    setValue("");
    if (command === "clear") {
      setEntries([]);
      return;
    }
    setEntries((prev) => [...prev.slice(-19), { id: nextId.current++, command, output: answer(command) }]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(value);
  };

  // Up / down recall earlier commands, like a real shell
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const step = e.key === "ArrowUp" ? -1 : 1;
    historyIndex.current = Math.min(Math.max(historyIndex.current + step, 0), history.current.length);
    setValue(history.current[historyIndex.current] ?? "");
  };

  return (
    <div role="group" aria-label="Terminal. Type a command to learn about Ankit." className="glass-card-lg">
      <div className="flex flex-col h-[520px] sm:h-[460px] p-5 font-mono text-[13px] leading-relaxed">
        <div aria-hidden className="flex items-center justify-between pb-3 pr-4 border-b border-white/10 text-xs text-white/70">
          <span>ankit@portfolio</span>
          <span className="flex items-center gap-2"><span className="status-dot" /> online</span>
        </div>

        <div
          ref={logRef}
          role="log"
          aria-label="Terminal output"
          tabIndex={0}
          className="relative flex-1 min-h-0 overflow-y-auto py-4 space-y-4 break-words focus-visible:outline focus-visible:outline-1 focus-visible:outline-lime"
        >
          {entries.map((entry) => (
            <div key={entry.id}>
              {entry.command && (
                <p className="text-white"><span aria-hidden className="text-lime">&gt; </span>{entry.command}</p>
              )}
              <div className="space-y-1 text-white/85">{entry.output}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pb-3">
          {QUICK_COMMANDS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => run(c)}
              className="px-2.5 py-2 sm:py-1.5 text-xs border border-lime/40 text-white/90 hover:bg-lime hover:text-on-accent focus-visible:bg-lime focus-visible:text-on-accent outline-none transition-colors"
            >
              {c}
            </button>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="flex items-center gap-2 ml-3 px-3 border border-white/15 focus-within:border-lime transition-colors"
        >
          <label htmlFor="terminal-input" className="text-lime">
            <span aria-hidden>&gt;</span>
            <span className="sr-only">Command</span>
          </label>
          {/* 16px on phones stops iOS zooming in on focus */}
          <input
            id="terminal-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="help"
            maxLength={60}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            className="flex-1 min-w-0 py-2.5 bg-transparent text-base sm:text-[13px] text-white placeholder:text-white/40 caret-lime outline-none"
          />
        </form>
      </div>
    </div>
  );
};
