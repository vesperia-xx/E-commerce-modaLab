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
        <div className="relative aspect-[3/4] overflow-hidden bg-bone-deep">
          <ProductImage
            src={displayImage}
            alt={product.title}
            width={600}
            height={800}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />

          {product.inStock === 0 && (
            <span className="absolute left-3 top-3 bg-bone px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-ash">
              Sold out
            </span>
          )}
        </div>
      </Link>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <Link
            href={`/product/${product.slug}`}
            className="text-[13px] leading-snug text-ink transition-colors hover:text-bronze"
          >
            {product.title}
          </Link>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ash">
            {product.gender === "kid" ? "Kids" : product.gender}
          </p>
        </div>

        <span className="shrink-0 text-[13px] tabular-nums text-ink">
          {currencyFormat(product.price)}
        </span>
      </div>
    </article>
  );
};
