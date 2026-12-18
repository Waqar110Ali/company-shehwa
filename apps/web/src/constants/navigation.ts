export interface NavigationItem {
  label: string;
  href: string;
}

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Technologies", href: "/#technologies" },
  { label: "Tutorial", href: "/#tutorial" },
  { label: "Projects", href: "/#projects" },
  { label: "Team", href: "/#team" },
  // No section exists for this yet — link currently resolves to
  // nothing (no scroll happens, silently does nothing).
  { label: "Career", href: "/#career" },
  { label: "Contact", href: "/#contact" },
  { label: "Book", href: "/book" },
];