import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="theme-page min-h-screen bg-black p-2 sm:p-4">
      <main className="relative min-h-[calc(100vh-1rem)] sm:min-h-[calc(100vh-2rem)] theme-shell max-w-[1600px] mx-auto bg-obsidian rounded-shell ring-1 ring-white/10 overflow-hidden flex items-center justify-center px-6">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="glow-sphere glow-lime w-[500px] h-[500px] -top-40 -right-40 opacity-60" />

        <div className="relative text-center space-y-6">
          <div className="status-tag justify-center">
            <span className="status-dot" /> // Error 404
          </div>
          <h1 className="text-[6rem] sm:text-[10rem] leading-none font-light tracking-[-0.06em]">
            <span className="italic font-medium text-lime-gradient">404</span>
          </h1>
          <p className="text-lg text-white/65">This page doesn't exist — or it moved.</p>
          <Link to="/" className="neon-button inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" aria-hidden /> Back to home
          </Link>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
