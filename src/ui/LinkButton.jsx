import { Link } from "react-router";

const LinkButton = ({
  children,
  to,
  onClick,
  elePadding,
  eleBg,
  elePosition,
}) => {
  const conditionalCss = `${elePosition ? elePosition : "inline-block  "} rounded-full ${eleBg ? `${eleBg}` : "bg-yellow-400"} ${elePadding ? `${elePadding}` : "px-4 py-3"} font-semibold tracking-wide text-stone-800 uppercase transition-colors duration-300 hover:bg-yellow-300 focus:ring focus:ring-yellow-300 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed `;
  return !to ? (
    <button onClick={onClick} className={conditionalCss}>
      {children}
    </button>
  ) : (
    <Link
      to={to}
      className="text-sm text-blue-500 hover:text-blue-600 hover:underline"
    >
      {children}
    </Link>
  );
};

export default LinkButton;
