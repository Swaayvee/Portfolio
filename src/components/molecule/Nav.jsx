import Link from "../atom/Link";

const Nav = ({ className = "", onClick }) => {
  const linkClass =
    "flex-1 self-center whitespace-nowrap relative hover:text-white hover:translate-y-[-2px] hover:scale-[1.02] transition-all duration-300 p-2 px-4 text-neutral-300";
  return (
    <nav className={`flex gap-5 py-2 text-center ${className}`}>
      <Link className={linkClass} to="/" onClick={onClick}>
        Accueil
      </Link>
      <Link className={linkClass} to="/#about" onClick={onClick}>
        A propos
      </Link>
      <Link className={linkClass} to="/#professionalProject" onClick={onClick}>
        Projet professionnel
      </Link>
      <Link className={linkClass} to="/#projects" onClick={onClick}>
        Projets
      </Link>
      <Link className={linkClass} to="/competences-but3" onClick={onClick}>
        Compétences BUT 3
      </Link>
    </nav>
  );
};

export default Nav;
