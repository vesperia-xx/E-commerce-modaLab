import Link from "next/link";

import { ProductsInCart } from "./ui/ProductsInCart";
import { CheckoutLink, OrderSummary } from "./ui/OrderSummary";
import { Title } from "@/components";

export default function CartPage() {
  return (
    <div className="pb-10">
      <Title title="Your bag" subtitle="Review your selection" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">
        <section>
          <div className="mb-6 flex items-baseline justify-between">
            <p className="eyebrow">Items</p>
            <Link
              href="/products"
              className="link-underline text-[10px] uppercase tracking-[0.22em] text-ink"
            >
              Continue shopping
            </Link>
          </div>

          <ProductsInCart />
        </section>

        <aside className="surface h-fit p-7">
          <h2 className="font-display text-2xl text-ink">Order summary</h2>
          <div className="mt-6">
            <OrderSummary />
          </div>
          <CheckoutLink />
        </aside>
      </div>
    </div>
  );
}
