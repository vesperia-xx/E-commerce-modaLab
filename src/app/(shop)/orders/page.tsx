export const revalidate = 0;

import Link from "next/link";
import { redirect } from "next/navigation";
import clsx from "clsx";
import { IoCardOutline } from "react-icons/io5";

import { getOrdersByUser } from "@/actions";
import { Title } from "@/components";

export default async function OrdersPage() {
  const { ok, orders = [] } = await getOrdersByUser();

  if (!ok) redirect("/auth/login");

  return (
    <>
      <Title title="Your orders" subtitle="Track and review past purchases" />

      {orders.length === 0 ? (
        <div className="border-t border-line py-20 text-center">
          <p className="font-display text-2xl">No orders yet.</p>
          <Link
            href="/products"
            className="link-underline mt-3 inline-block text-[10px] uppercase tracking-[0.22em]"
          >
            Browse the collection
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table-base">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="font-medium tabular-nums">
                    #{order.id.split("-").at(-1)}
                  </td>
                  <td className="text-ash">
                    {order.OrderAddress?.firstName} {order.OrderAddress?.lastName}
                  </td>
                  <td>
                    <span
                      className={clsx(
                        "inline-flex items-center gap-1.5 text-[11px]",
                        order.isPaid ? "text-bronze" : "text-ash"
                      )}
                    >
                      <IoCardOutline size={14} />
                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </td>
                  <td className="text-right">
                    <Link
                      href={`/orders/${order.id}`}
                      className="link-underline text-[10px] uppercase tracking-[0.2em]"
                    >
                      View order
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
