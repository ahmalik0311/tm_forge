"use client";

import { useState } from "react";
import { TopBar } from "./TopBar";
import { MobileMenu } from "./MobileMenu";
import { Navbar, NavbarBrand } from "./Navbar";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#E8D0D0] w-full">
      <div className="container 4xl:max-w-[1715px]! mx-auto">
        <TopBar />

        <div className="max-w-[1720px] mx-auto">
          <nav className="relative flex w-full flex-nowrap items-center justify-between xl:flex-wrap xl:justify-start xl:py-4 4xl:py-[19px]">
            <div className="flex w-full flex-wrap items-center justify-between gap-2 pt-2 pb-2 xl:pt-0 xl:pb-0">
              <NavbarBrand onMenuOpen={() => setIsMobileMenuOpen(true)} />
              <Navbar />
            </div>
          </nav>
        </div>
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}
