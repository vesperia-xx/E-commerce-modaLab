"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { ProductImage, QuantitySelector } from "@/components";
import { useCartStore } from "@/store";
import { currencyFormat } from "@/utils";

export const ProductsInCart = () => {
  const updateProductQuantity = useCartStore(
    (state) => state.updateProductQuantity
  );
  const removeProduct = useCartStore((state) => state.removeProduct);

  const [loaded, setLoaded] = useState(false);
  const productsInCart = useCartStore((state) => state.cart);

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <p className="py-8 text-sm text-ash">Loading bag…</p>;
  }

  if (productsInCart.length === 0) {
    return <p className="py-8 text-sm text-ash">Your bag is empty.</p>;
  }

  return (
    <div className="divide-y divide-line border-y border-line">
      {productsInCart.map((product) => (
        <div
          key={`${product.slug}-${product.size}`}
          className="flex gap-5 py-6"
        >
          <Link href={`/product/${product.slug}`} className="shrink-0">
            <ProductImage
              src={product.image}
              width={96}
              height={128}
              alt={product.title}
              className="h-32 w-24 object-cover"
            />
          </Link>

          <div className="flex flex-1 flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Link
                  href={`/product/${product.slug}`}
                  className="link-underline text-sm text-ink"
                >
                  {product.title}
                </Link>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ash">
                  Size {product.size}
                </p>
              </div>

              <span className="text-sm tabular-nums text-ink">
                {currencyFormat(product.price * product.quantity)}
              </span>
            </div>

            <div className="mt-auto flex items-end justify-between gap-4 pt-5">
              <QuantitySelector
                quantity={product.quantity}
                onQuantityChanged={(quantity) =>
                  updateProductQuantity(product, quantity)
                }
              />

              <button
                onClick={() => removeProduct(product)}
                className="link-underline text-[10px] uppercase tracking-[0.2em] text-ash transition-colors hover:text-red-800"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
