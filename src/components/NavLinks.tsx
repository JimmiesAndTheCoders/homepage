import { Link } from "react-router-dom";

type NavItem = { to: string; label: string };

type Props = {
  items?: NavItem[];
  ulClassName?: string;
  linkClassName?: string;
};

const defaultItems: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/media", label: "Media" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export default function NavLinks({
  items = defaultItems,
  ulClassName = "flex space-x-4 text-white text-lg font-semibold",
  // ensure inline-block + transform so hover translate works
  linkClassName = "text-shadow-lg inline-block transform transition-transform duration-300 hover:-translate-y-1",
}: Props) {
  return (
    <ul className={ulClassName}>
      {items.map((it) => (
        <li key={it.to}>
          <Link to={it.to} className={linkClassName}>
            {it.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}