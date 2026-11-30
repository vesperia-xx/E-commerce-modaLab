import Link from "next/link";
import { redirect } from "next/navigation";

import { getOrderById } from "@/actions/order/get-order-by-id";
import {
  OrderStatus,
  OrderSummaryRows,
  PayPalButton,
  ProductImage,
  Title,
} from "@/components";
import { currencyFormat } from "@/utils";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function OrdersByIdPage({ params }: Props) {
  const { id } = await params;
  const { ok, order } = await getOrderById(id);

  if (!ok || !order) redirect("/orders");

  const address = order.OrderAddress;
  const paypalEnabled = Boolean(process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID);

  return (
    <div className="pb-10">
      <Title title={`Order #${id.split("-").at(-1)}`} subtitle="Order details" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">
        <section>
          <OrderStatus isPaid={order.isPaid} />

          <div className="mt-8 divide-y divide-line border-y border-line">
            {order.OrderItem.map((item) => (
              <div key={item.product.slug + "-" + item.size} className="flex gap-5 py-6">
                <ProductImage
                  src={item.product.ProductImage[0]?.url}
                  width={88}
                  height={116}
                  alt={item.product.title}
                  className="h-28 w-20 shrink-0 object-cover"
                />

                <div className="flex flex-1 items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="link-underline text-sm text-ink"
                    >
                      {item.product.title}
                    </Link>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ash">
                      Size {item.size} · Qty {item.quantity}
                    </p>
                  </div>

                  <span className="text-sm tabular-nums">
                    {currencyFormat(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="surface h-fit p-7">
          <h2 className="font-display text-2xl text-ink">Delivery</h2>

          <div className="mt-5 space-y-0.5 text-sm text-ink/80">
            <p className="font-medium text-ink">
              {address?.firstName} {address?.lastName}
            </p>
            <p>{address?.address}</p>
            {address?.address2 && <p>{address.address2}</p>}
            <p>
              {address?.postalCode} {address?.city}
            </p>
            <p>{address?.countryId}</p>
            <p>{address?.phone}</p>
          </div>

          <div className="my-8 h-px bg-line" />

          <h2 className="font-display text-2xl text-ink">Summary</h2>
          <div className="mt-5">
            <OrderSummaryRows
              itemsInCart={order.itemsInOrder}
              subTotal={order.subTotal}
              tax={order.tax}
              total={order.total}
            />
          </div>

          <div className="mt-8">
            {order.isPaid ? (
              <p className="border border-line px-4 py-3 text-center text-[10px] uppercase tracking-[0.2em] text-bronze">
                Payment confirmed
              </p>
            ) : paypalEnabled ? (
              <PayPalButton amount={order.total} orderId={order.id} />
            ) : (
              <p className="border border-line px-4 py-3 text-center text-[10px] uppercase tracking-[0.2em] text-ash">
                Online payment is being configured
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
