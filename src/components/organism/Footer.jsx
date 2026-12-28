import React from "react";

const Footer = () => {
  return (
    <footer className="text-center text-sm p-4 bg-neutral-900 border-t border-neutral-800 text-neutral-400 mt-auto shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 px-6">
        <p>© {new Date().getFullYear()} Arthur Touron</p>
        <p>Portfolio personnel</p>
      </div>
    </footer>
  );
};

export default Footer;
