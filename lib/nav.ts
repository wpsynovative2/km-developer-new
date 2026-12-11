export const navItems = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "journey", label: "Journey" },
  { id: "team", label: "Team" },
  { id: "contact", label: "Contact" },
] as const;

export type NavId = (typeof navItems)[number]["id"];

export function navHref(id: NavId) {
  return id === "top" ? "/" : `/#${id}`;
}
