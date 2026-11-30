"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { useSession } from "next-auth/react";
import {
  IoCloseOutline,
  IoLogInOutline,
  IoLogOutOutline,
  IoPeopleOutline,
  IoPersonOutline,
  IoSearchOutline,
  IoShirtOutline,
  IoTicketOutline,
} from "react-icons/io5";

import { useUIStore } from "@/store";
import { logout } from "@/actions";

const NAV_LINKS = [
  { href: "/gender/women", label: "Women" },
  { href: "/gender/men", label: "Men" },
  { href: "/gender/kid", label: "Kids" },
  { href: "/gender/unisex", label: "Unisex" },
  { href: "/products", label: "All pieces" },
];

export const Sidebar = () => {
  const isSideMenuOpen = useUIStore((state) => state.isSideMenuOpen);
  const closeMenu = useUIStore((state) => state.closeSideMenu);

  const router = useRouter();
  const [query, setQuery] = useState("");

  const { data: session } = useSession();
  const isAuthenticated = !!session?.user;
  const isAdmin = session?.user.role === "admin";

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    closeMenu();
    router.push(term ? `/search?q=${encodeURIComponent(term)}` : "/search");
  };

  return (
    <div>
      {isSideMenuOpen && (
        <div className="fixed inset-0 z-40 bg-ink/40" onClick={closeMenu} />
      )}

      <nav
        className={clsx(
          "fixed right-0 top-0 z-50 flex h-screen w-full max-w-[420px] transform flex-col bg-bone p-6 shadow-2xl transition-transform duration-300 ease-out",
          { "translate-x-full": !isSideMenuOpen }
        )}
      >
        <div className="flex items-center justify-between">
          <span className="eyebrow">Menu</span>
          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="p-1 text-ink transition-opacity hover:opacity-60"
          >
            <IoCloseOutline size={24} />
          </button>
        </div>

        {/* Search */}
        <form onSubmit={onSearch} className="relative mt-10">
          <IoSearchOutline
            size={16}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-ash"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pieces"
            className="w-full border-b border-line bg-transparent py-3 pl-7 text-sm outline-none transition-colors placeholder:text-ash/70 focus:border-ink"
          />
        </form>

        {/* Collections */}
        <div className="mt-10 space-y-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block font-display text-2xl text-ink transition-colors hover:text-bronze"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="my-8 h-px w-full bg-line" />

        {/* Account */}
        <div className="space-y-1">
          {isAuthenticated && (
            <>
              <SideLink
                href="/profile"
                icon={<IoPersonOutline size={18} />}
                label="Profile"
                onClick={closeMenu}
              />
              <SideLink
                href="/orders"
                icon={<IoTicketOutline size={18} />}
                label="Orders"
                onClick={closeMenu}
              />
            </>
          )}

          {!isAuthenticated && (
            <SideLink
              href="/auth/login"
              icon={<IoLogInOutline size={18} />}
              label="Sign in"
              onClick={closeMenu}
            />
          )}

          {isAuthenticated && (
            <button
              onClick={() => logout()}
              className="flex w-full items-center gap-3 px-1 py-2.5 text-left text-[10px] uppercase tracking-[0.22em] text-ink transition-colors hover:text-bronze"
            >
              <IoLogOutOutline size={18} />
              Sign out
            </button>
          )}
        </div>

        {isAdmin && (
          <>
            <div className="my-6 h-px w-full bg-line" />

            <span className="eyebrow">Admin</span>
            <div className="mt-4 space-y-1">
              <SideLink
                href="/admin/products"
                icon={<IoShirtOutline size={18} />}
                label="Products"
                onClick={closeMenu}
              />
              <SideLink
                href="/admin/orders"
                icon={<IoTicketOutline size={18} />}
                label="Orders"
                onClick={closeMenu}
              />
              <SideLink
                href="/admin/users"
                icon={<IoPeopleOutline size={18} />}
                label="Customers"
                onClick={closeMenu}
              />
            </div>
          </>
        )}

        <p className="mt-auto pt-10 text-[9px] uppercase tracking-[0.28em] text-ash">
          Modern essentials, engineered.
        </p>
      </nav>
    </div>
  );
};

function SideLink({
  href,
  icon,
  label,
  onClick,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 px-1 py-2.5 text-[10px] uppercase tracking-[0.22em] text-ink transition-colors hover:text-bronze"
    >
      {icon}
      {label}
    </Link>
  );
}
