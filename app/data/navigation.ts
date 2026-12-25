export type NavLink = {
  href: string;
  label: string;
};

export const NAV_LINKS: readonly NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/places", label: "Explore Places" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];
