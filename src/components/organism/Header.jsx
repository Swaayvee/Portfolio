import { useState } from "react";
import Nav from "../molecule/Nav";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <div className="hidden md:flex w-full justify-between items-center">
          <Nav />
        </div>

        <div className="md:hidden w-full flex justify-end">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg border border-neutral-700 px-3 py-2 text-sm text-neutral-200"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? "Fermer" : "Menu"}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 w-full bg-neutral-950/60 backdrop-blur-2xl border-b border-white/10 shadow-2xl overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-4 py-6">
          <Nav className="flex-col w-full" onClick={() => setIsOpen(false)} />
        </div>
      </div>
    </header>
  );
};

export default Header;
