import { auth } from "@/auth.config";
import Link from "next/link";
import { redirect } from "next/navigation";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/users", label: "Users" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (session?.user.role !== "admin") redirect("/auth/login");

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center gap-3 border-b border-line pb-5">
        <p className="eyebrow mr-3">Studio</p>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="link-underline text-[10px] uppercase tracking-[0.22em] text-ink"
          >
            {link.label}
          </Link>
        ))}
      </div>
      {children}
    </div>
  );
}
