import Link from "../atom/Link";

const Contact = () => {
  return (
    <div className="flex flex-row-reverse gap-4">
      <Link
        className="flex items-center"
        href="mailto:touron.arthur77@gmail.com"
      >
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      </Link>
      <Link href="https://github.com/Swaayveee">
        <img className="w-6 h-6" src="/assets/github_dark.svg" alt="GitHub" />
      </Link>
      <Link href="https://www.linkedin.com/in/arthur-touron-296815346/">
        <img
          className="w-6 h-6 fill-white"
          src="/assets/linkedin.svg"
          alt="LinkedIn"
        />
      </Link>
    </div>
  );
};

export default Contact;
