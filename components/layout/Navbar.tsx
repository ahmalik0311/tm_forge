"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LiveChatButton } from "@/components/ui/LiveChatButton";
import {
  getDropdownColumnClass,
  getDropdownMinWidth,
  getDropdownWidth,
  isActiveRoute,
} from "@/lib/menu-utils";
import { menuItems, shouldHideDropdownTitle } from "@/lib/menu";

const DROPDOWN_BUTTON_TITLES = new Set([
  "Trademark Services",
  "Business Services",
  "Financial Services",
]);

function ChevronIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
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
  );
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <div className="hidden xl:flex flex-grow basis-[100%] items-center xl:mt-0 xl:basis-auto xl:p-0 rounded-md">
      <ul className="list-style-none menu-items xl:mx-auto flex flex-col ps-0 xl:flex-row gap-4 2xl:gap-6 xl:items-baseline">
            {menuItems.map((item) =>
              item.dropdown ? (
                <li key={item.title} className="relative group">
                  {DROPDOWN_BUTTON_TITLES.has(item.title) ? (
                    <button
                      type="button"
                      className={`flex items-center gap-1 p-0 transition-all duration-200 font-poppins hover:ease-in-out hover:text-black hover:border-bottom text-black text-[13px] 4xl:text-[20px] ${
                        isActiveRoute(item.href, pathname, item.dropdown)
                          ? "!text-black font-normal"
                          : "font-normal"
                      }`}
                    >
                      {item.title}
                      <ChevronIcon />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={`flex items-center gap-1 p-0 transition-all duration-200 font-poppins hover:ease-in-out hover:text-black text-light text-[12px] 4xl:text-[20px] ${
                        isActiveRoute(item.href, pathname, item.dropdown)
                          ? "!text-black font-normal"
                          : "font-normal"
                      }`}
                    >
                      {item.title}
                      <ChevronIcon />
                    </Link>
                  )}

                  <ul
                    className="absolute top-full mt-3 left-1/2 -translate-x-1/2 rounded-2xl bg-[linear-gradient(181deg,rgba(232,208,208,1)_0%,rgba(255,255,255,1)_57%)] shadow-2xl opacity-0 invisible -translate-y-5 scale-95 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:scale-100 transition-all duration-500 ease-out z-50 overflow-hidden border-t-4 border-primary"
                    style={{
                      width: getDropdownWidth(item.title),
                      minWidth: getDropdownMinWidth(item.title),
                      maxWidth: "calc(100vw - 2rem)",
                    }}
                  >
                    <li className="p-0">
                      <div
                        className={`grid gap-0 grid-cols-1 items-end ${getDropdownColumnClass(item.dropdown.length)} 2xl:gap-3 min-h-[101px]`}
                      >
                        {item.dropdown.map((section) => (
                          <div
                            key={section.title || section.items[0]?.href}
                            className="space-y-3 rounded-2xl p-4 2xl:p-4"
                          >
                            {!shouldHideDropdownTitle(section.title) && (
                              <Link
                                href={section.href}
                                className="text-[13px] font-semibold text-slate-900 transition-all duration-300 block hover:scale-105"
                              >
                                {section.title}
                              </Link>
                            )}
                            <ul className="space-y-2">
                              {section.items.map((subItem) => (
                                <li key={subItem.href}>
                                  <Link
                                    href={subItem.href}
                                    className={`group flex items-center gap-2 text-[13px] transition-all duration-300 ${
                                      pathname === subItem.href
                                        ? "text-primary font-semibold"
                                        : "text-black hover:text-primary hover:scale-105"
                                    }`}
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className={`h-3 w-3 shrink-0 transition-transform duration-200 ${
                                        pathname === subItem.href
                                          ? "text-primary translate-x-1"
                                          : "text-primary opacity-70 group-hover:translate-x-1"
                                      }`}
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M9 5l7 7-7 7"
                                      />
                                    </svg>
                                    <span>{subItem.title}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </li>
                  </ul>
                </li>
              ) : (
                <li key={item.title} className="relative">
                  <Link
                    href={item.href}
                    className={`p-0 transition-all duration-200 hover:ease-in-out font-poppins hover:text-primary text-[13px] 4xl:text-[20px] ${
                      pathname === item.href
                        ? "text-black font-normal"
                        : "font-normal"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              ),
            )}
          </ul>

      <div className="flex items-center justify-center">
        <LiveChatButton
          btnClass="bg-primary text-white px-7 py-[10px] font-extrabold text-[14px] 4xl:text-xl hover:bg-secondary hover:text-primary rounded-4xl border-white hover:shadow-[0_16px_40px_rgba(142,23,24,0.45)] uppercase font-inter border-1 transition-all duration-300 ease-in-out"
          text="FREE CONSULTATION"
        />
      </div>
    </div>
  );
}

export function NavbarBrand({
  onMenuOpen,
}: {
  onMenuOpen: () => void;
}) {
  return (
    <div className="flex w-full items-center justify-between xl:w-auto xl:justify-start xl:gap-4">
      <Link href="/">
        <Image
          src="/assets/images/logo/logo.webp"
          alt="Trademark Forge logo"
          width={325}
          height={49}
          className="object-contain w-[clamp(200px,17vw,325px)]"
          priority
        />
      </Link>

      <button
        className="block border-0 bg-transparent px-0 xl:hidden"
        type="button"
        onClick={onMenuOpen}
        aria-label="Open menu"
      >
        <span className="[&>svg]:w-12 [&>svg]:stroke-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            className="object-contain"
          >
            <path
              d="M4 6H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M4 12H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M4 18H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
    </div>
  );
}
