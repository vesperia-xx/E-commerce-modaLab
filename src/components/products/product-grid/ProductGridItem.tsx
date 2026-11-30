"use client";

import Link from "next/link";
import { useState } from "react";

import { Product } from "@/interfaces";
import { ProductImage } from "@/components";
import { currencyFormat } from "@/utils";

interface Props {
  product: Product;
}

export const ProductGridItem = ({ product }: Props) => {
  const [displayImage, setDisplayImage] = useState(product.images[0]);
  const secondaryImage = product.images[1] ?? product.images[0];

  return (
    <article
      className="fade-in group"
      onMouseEnter={() => setDisplayImage(secondaryImage)}
      onMouseLeave={() => setDisplayImage(product.images[0])}
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] w-full min-w-0 overflow-hidden rounded-2xl bg-bone-deep">
          <ProductImage
            src={displayImage}
            alt={product.title}
            width={600}
            height={800}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />

          {product.inStock === 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-medium text-ash backdrop-blur-sm">
              Sold out
            </span>
          )}
        </div>
      </Link>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={`/product/${product.slug}`}
            className="text-sm font-medium leading-snug text-ink transition-colors hover:text-accent"
          >
            {product.title}
          </Link>
          <p className="mt-1 text-[11px] capitalize text-ash">
            {product.gender === "kid" ? "Kids" : product.gender}
          </p>
        </div>

        <span className="shrink-0 text-sm font-medium tabular-nums text-ink">
          {currencyFormat(product.price)}
        </span>
      </div>
    </article>
  );
};
