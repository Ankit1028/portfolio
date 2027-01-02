interface WrittenProps {
  text: string;
  className?: string;
}

/** Text the pen writes letter by letter. Screen readers get the plain text instead. */
export const Written = ({ text, className = "" }: WrittenProps) => (
  <>
    <span className="sr-only">{text}</span>
    <span className={`written ${className}`} aria-hidden>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="written-word">
            {[...word].map((letter, k) => <span key={k} className="written-letter">{letter}</span>)}
          </span>
        </span>
      ))}
    </span>
  </>
);
