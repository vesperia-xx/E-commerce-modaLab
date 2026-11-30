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
        <div
          className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm"
          onClick={closeMenu}
        />
      )}

      <nav
        className={clsx(
          "fixed right-0 top-0 z-50 flex h-screen w-full max-w-[420px] transform flex-col overflow-y-auto rounded-l-[32px] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-out",
          { "translate-x-full": !isSideMenuOpen }
        )}
      >
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-medium text-ash">Menu</span>
          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="rounded-full p-2 text-ink transition-colors hover:bg-bone-deep"
          >
            <IoCloseOutline size={24} />
          </button>
        </div>

        {/* Search */}
        <form onSubmit={onSearch} className="relative mt-10">
          <IoSearchOutline
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-ash"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pieces"
            className="w-full border border-line bg-bone py-3 pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-ash/70 focus:border-accent focus:bg-white"
          />
        </form>

        {/* Collections */}
        <div className="mt-10 space-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block text-2xl font-semibold tracking-[-0.04em] text-ink transition-colors hover:text-accent"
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
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-ink transition-colors hover:bg-bone-deep hover:text-accent"
            >
              <IoLogOutOutline size={18} />
              Sign out
            </button>
          )}
        </div>

        {isAdmin && (
          <>
            <div className="my-6 h-px w-full bg-line" />

            <span className="text-[12px] font-medium text-ash">Admin</span>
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

        <p className="mt-auto pt-10 text-[12px] text-ash">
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
      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-bone-deep hover:text-accent"
    >
      {icon}
      {label}
    </Link>
  );
}
