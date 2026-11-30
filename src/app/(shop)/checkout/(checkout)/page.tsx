import Link from "next/link";

import { Title } from "@/components";
import { PlaceOrder } from "./ui/PlaceOrder";
import { ProductsInCart } from "./ui/ProductsInCart";

export default function CheckoutPage() {
  return (
    <div className="pb-10">
      <Title title="Review order" subtitle="One last look before payment" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">
        <section>
          <div className="mb-6 flex items-baseline justify-between">
            <p className="eyebrow">Your pieces</p>
            <Link
              href="/cart"
              className="link-underline text-[10px] uppercase tracking-[0.22em] text-ink"
            >
              Edit bag
            </Link>
          </div>

          <ProductsInCart />
        </section>

        <PlaceOrder />
      </div>
    </div>
  );
}
