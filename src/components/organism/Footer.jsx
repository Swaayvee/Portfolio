import React from "react";

const Footer = () => {
  return (
    <footer className="text-center text-sm p-4 bg-neutral-900 border-t border-neutral-800 text-neutral-400 mt-auto shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 px-6 opacity-80">
        <p>© 2025 Arthur Touron. Tous droits réservés.</p>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Disponible pour de nouveaux projets</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
