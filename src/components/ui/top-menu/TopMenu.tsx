"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  IoBagOutline,
  IoMenuOutline,
  IoSearchOutline,
} from "react-icons/io5";

import { useCartStore, useUIStore } from "@/store";

const LINKS = [
  { href: "/gender/women", label: "Women" },
  { href: "/gender/men", label: "Men" },
  { href: "/gender/kid", label: "Kids" },
  { href: "/gender/unisex", label: "Unisex" },
];

export const TopMenu = () => {
  const openSideMenu = useUIStore((state) => state.openSideMenu);
  const totalItemsInCart = useCartStore((state) => state.getTotalItems());

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/85 backdrop-blur-xl">
      {/* Announcement */}
      <div className="border-b border-line/70 bg-bone/60">
        <p className="py-2 text-center text-[12px] text-ash">
          Complimentary shipping on orders over $150
        </p>
      </div>

      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        {/* Mobile menu trigger */}
        <button
          onClick={openSideMenu}
          aria-label="Open menu"
          className="-ml-2 rounded-full p-2.5 text-ink transition-colors hover:bg-bone-deep md:hidden"
        >
          <IoMenuOutline size={22} />
        </button>

        {/* Wordmark */}
        <Link
          href="/"
          aria-label="ModaLab home"
          className="flex shrink-0 items-baseline"
        >
          <span className="text-[18px] font-semibold tracking-[-0.05em] text-ink">
            modalab<span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-2 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[13px] font-medium text-ink/70 transition-colors hover:bg-bone-deep hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Utilities */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/search"
            aria-label="Search"
            className="rounded-full p-2.5 text-ink transition-colors hover:bg-bone-deep hover:text-accent"
          >
            <IoSearchOutline size={20} />
          </Link>

          <Link
            href={totalItemsInCart === 0 && loaded ? "/empty" : "/cart"}
            aria-label="Shopping bag"
            className="relative rounded-full p-2.5 text-ink transition-colors hover:bg-bone-deep hover:text-accent"
          >
            <IoBagOutline size={20} />
            {loaded && totalItemsInCart > 0 && (
              <span className="fade-in absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold leading-none text-white">
                {totalItemsInCart}
              </span>
            )}
          </Link>

          <button
            onClick={openSideMenu}
            className="hidden rounded-full px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-bone-deep hover:text-accent md:block"
          >
            Menu
          </button>
        </div>
      </nav>
    </header>
  );
};
