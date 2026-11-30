"use client";

import { getStockBySlug } from "@/actions";
import { useEffect, useState } from "react";

interface Props {
  slug: string;
}

export const StockLabel = ({ slug }: Props) => {
  const [stock, setStock] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    getStockBySlug(slug).then((inStock) => {
      if (active) setStock(inStock);
    });

    return () => {
      active = false;
    };
  }, [slug]);

  if (stock === null) {
    return <span className="eyebrow block animate-pulse">Checking availability</span>;
  }

  return (
    <span className="eyebrow flex items-center gap-2">
      <span
        className={stock > 0 ? "h-1.5 w-1.5 rounded-full bg-accent" : "h-1.5 w-1.5 rounded-full bg-red-600"}
      />
      {stock > 0 ? `${stock} available` : "Sold out"}
    </span>
  );
};
