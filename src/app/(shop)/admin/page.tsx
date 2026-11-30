import Link from "next/link";

import { Title } from "@/components";

const cards = [
  {
    href: "/admin/products",
    title: "Products",
    copy: "Edit the catalogue, inventory, images and sizes.",
  },
  {
    href: "/admin/orders",
    title: "Orders",
    copy: "Review purchases and payment status.",
  },
  {
    href: "/admin/users",
    title: "Users",
    copy: "Manage account roles and access.",
  },
];

export default function AdminPage() {
  return (
    <>
      <Title title="Studio" subtitle="ModaLab administration" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="surface p-7">
            <h2 className="font-display text-2xl text-ink">{card.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ash">{card.copy}</p>
            <span className="link-underline mt-6 inline-block text-[10px] uppercase tracking-[0.22em]">
              Open
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
