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
    <header className="sticky top-0 z-30 bg-bone/90 backdrop-blur-md">
      {/* Announcement */}
      <div className="border-b border-line">
        <p className="py-2.5 text-center text-[9px] uppercase tracking-[0.3em] text-ash">
          Complimentary shipping on orders over $150
        </p>
      </div>

      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-5 py-4 sm:px-8">
        {/* Mobile menu trigger */}
        <button
          onClick={openSideMenu}
          aria-label="Open menu"
          className="-ml-2 p-2 text-ink transition-opacity hover:opacity-60 md:hidden"
        >
          <IoMenuOutline size={22} />
        </button>

        {/* Wordmark */}
        <Link
          href="/"
          aria-label="ModaLab home"
          className="flex shrink-0 items-baseline gap-1.5"
        >
          <span className="text-[15px] font-semibold uppercase leading-none tracking-[0.42em] text-ink">
            Moda
          </span>
          <span className="text-[15px] font-semibold uppercase leading-none tracking-[0.42em] text-bronze">
            Lab
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-underline text-[10px] font-medium uppercase tracking-[0.26em] text-ink/80 transition-colors hover:text-ink"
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
            className="p-2 text-ink transition-opacity hover:opacity-60"
          >
            <IoSearchOutline size={20} />
          </Link>

          <Link
            href={totalItemsInCart === 0 && loaded ? "/empty" : "/cart"}
            aria-label="Shopping bag"
            className="relative p-2 text-ink transition-opacity hover:opacity-60"
          >
            <IoBagOutline size={20} />
            {loaded && totalItemsInCart > 0 && (
              <span className="fade-in absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[9px] font-medium leading-none text-bone">
                {totalItemsInCart}
              </span>
            )}
          </Link>

          <button
            onClick={openSideMenu}
            className="hidden p-2 text-[10px] font-medium uppercase tracking-[0.26em] text-ink transition-opacity hover:opacity-60 md:block"
          >
            Menu
          </button>
        </div>
      </nav>
    </header>
  );
};
