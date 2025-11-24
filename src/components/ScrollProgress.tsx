import { useEffect, useState, useCallback } from "react";

export const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScrollProgress = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    setScrollProgress(Math.min(100, Math.max(0, progress)));
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateScrollProgress(); // Initial calculation
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [updateScrollProgress]);

  return (
    <div className="fixed right-0 top-0 h-full w-3 z-50 pointer-events-none">
      <div className="h-full w-full bg-muted border-l-4 border-foreground relative">
        <div
          className="absolute bottom-0 w-full bg-primary border-l-4 border-foreground transition-all duration-150 ease-out"
          style={{
            height: `${scrollProgress}%`,
          }}
        />
      </div>
    </div>
  );
};

