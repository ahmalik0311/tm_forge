"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveRoute } from "@/lib/menu-utils";
import { menuItems } from "@/lib/menu";

const DROPDOWN_BUTTON_TITLES = new Set([
  "Trademark Services",
  "Business Services",
  "Financial Services",
]);

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-[1040] bg-black/40 xl:hidden"
          onClick={onClose}
          aria-label="Close menu overlay"
        />
      )}

      <div
        className={`fixed top-0 left-0 z-[1045] flex w-[250px] h-full flex-col border-none bg-secondary bg-clip-padding text-primary shadow-sm outline-none transition duration-300 ease-in-out xl:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between p-4 border-gray-800/10 border-b">
          <Image
            src="/assets/images/logo/logo.webp"
            alt="Trademark Forge logo"
            width={180}
            height={80}
            className="object-contain h-auto"
          />
          <button
            type="button"
            className="box-content rounded-none border-none text-black hover:text-black hover:no-underline focus:text-neutral-800 focus:opacity-100 focus:shadow-none focus:outline-none"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-grow p-4 h-auto overflow-y-auto header_overflow">
          <ul className="list-style-none menu-items flex flex-col ps-0 relative [&>li]:pb-3 [&>li]:mb-3 [&>li]:border-b-gray-800/10 [&>li]:border-b">
            {menuItems.map((item) =>
              item.dropdown ? (
                <li
                  key={item.title}
                  className="relative border-b border-gray-800/10 pb-3 mb-3 text-base font-bold"
                >
                  <details>
                    <summary className="flex items-center justify-between cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      {DROPDOWN_BUTTON_TITLES.has(item.title) ? (
                        <span
                          className={
                            isActiveRoute(item.href, pathname, item.dropdown)
                              ? "!font-bold text-black"
                              : ""
                          }
                        >
                          {item.title}
                        </span>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={(event) => event.stopPropagation()}
                          className={
                            isActiveRoute(item.href, pathname, item.dropdown)
                              ? "!font-bold text-black"
                              : ""
                          }
                        >
                          {item.title}
                        </Link>
                      )}
                      <span className="flex items-center justify-center p-1 text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </span>
                    </summary>

                    <ul className="pl-1 mt-3 space-y-3">
                      {item.dropdown.map((section) => (
                        <li key={section.title || section.items[0]?.href} className="space-y-1">
                          <ul className="pl-2 space-y-2">
                            {section.items.map((subItem) => (
                              <li key={subItem.href}>
                                <Link
                                  href={subItem.href}
                                  onClick={onClose}
                                  className={`block text-xs ${
                                    pathname === subItem.href
                                      ? "text-black font-bold"
                                      : "text-primary"
                                  }`}
                                >
                                  {subItem.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.title} className="relative">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`p-0 transition-all duration-200 hover:ease-in-out hover:text-black text-black font-bold text-base! ${
                      pathname === item.href ? "!text-black !font-bold" : ""
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </>
  );
}
