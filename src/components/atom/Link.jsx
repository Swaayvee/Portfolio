import { Link as RouterLink } from "react-router-dom";

const Link = ({ className, href, to, children, ...props }) => {
  if (to) {
    return (
      <RouterLink className={className} to={to} {...props}>
        {children}
      </RouterLink>
    );
  }

  return (
    <a className={className} href={href} {...props}>
      {children}
    </a>
  );
};

export default Link;
