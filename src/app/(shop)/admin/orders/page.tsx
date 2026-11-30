export const revalidate = 0;

import Link from "next/link";
import { redirect } from "next/navigation";

import { getPaginatedOrders } from "@/actions";
import { OrderStatus, Pagination, Title } from "@/components";

export default async function AdminOrdersPage() {
  const { ok, orders = [] } = await getPaginatedOrders();

  if (!ok) redirect("/auth/login");

  return (
    <>
      <Title title="Orders" subtitle="All customer purchases" />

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
                  <OrderStatus isPaid={order.isPaid} />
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

      <Pagination totalPages={1} />
    </>
  );
}
