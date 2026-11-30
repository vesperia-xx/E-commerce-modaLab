"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { ProductImage } from "@/components";
import { useCartStore } from "@/store";
import { currencyFormat } from "@/utils";

export const ProductsInCart = () => {
  const [loaded, setLoaded] = useState(false);
  const productsInCart = useCartStore((state) => state.cart);

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <p className="py-8 text-sm text-ash">Loading bag…</p>;
  }

  return (
    <div className="divide-y divide-line border-y border-line">
      {productsInCart.map((product) => (
        <div
          key={`${product.slug}-${product.size}`}
          className="flex gap-5 py-6"
        >
          <ProductImage
            src={product.image}
            width={88}
            height={116}
            alt={product.title}
            className="h-28 w-20 shrink-0 object-cover"
          />

          <div className="flex flex-1 items-start justify-between gap-4">
            <div>
              <Link
                href={`/product/${product.slug}`}
                className="link-underline text-sm text-ink"
              >
                {product.title}
              </Link>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ash">
                Size {product.size} · Qty {product.quantity}
              </p>
            </div>

            <span className="text-sm tabular-nums text-ink">
              {currencyFormat(product.price * product.quantity)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
