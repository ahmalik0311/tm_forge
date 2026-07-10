import type { MenuDropdown } from "./menu";

export function isActiveRoute(
  href: string,
  pathname: string,
  dropdown?: MenuDropdown[],
) {
  if (pathname === href) return true;

  if (!dropdown) return false;

  return dropdown.some((section) => {
    if (pathname === section.href) return true;
    return section.items.some((item) => pathname === item.href);
  });
}

export function getDropdownWidth(title: string) {
  if (title === "Trademark Services") return "min(90vw, 611px)";
  return "min(90vw, 321px)";
}

export function getDropdownMinWidth(title: string) {
  if (title === "Trademark Services" || title === "Business Services") {
    return "320px";
  }
  return "280px";
}

export function getDropdownColumnClass(dropdownCount: number) {
  if (dropdownCount === 4) return "lg:grid-cols-2";
  if (dropdownCount === 1) return "lg:grid-cols-1";
  return "lg:grid-cols-2";
}
