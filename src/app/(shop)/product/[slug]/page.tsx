export const revalidate = 604800; // 7 days

import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";

import {
  ProductMobileSlideshow,
  ProductSlideshow,
  StockLabel,
} from "@/components";
import { getProductBySlug } from "@/actions";
import { currencyFormat } from "@/utils";

import { AddToCart } from "./ui/AddToCart";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

const imageUrl = (src?: string) =>
  !src ? undefined : src.startsWith("http") ? src : `/products/${src}`;

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  return {
    title: product?.title ?? "Product not found",
    description: product?.description ?? "",
    openGraph: {
      title: product?.title ?? "Product not found",
      description: product?.description ?? "",
      images: imageUrl(product?.images[0]) ? [imageUrl(product?.images[0])!] : [],
    },
  };
}

export default async function ProductBySlugPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  return (
    <div className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      {/* Gallery */}
      <div className="min-w-0">
        <ProductMobileSlideshow
          title={product.title}
          images={product.images}
          className="block lg:hidden"
        />

        <ProductSlideshow
          title={product.title}
          images={product.images}
          className="hidden lg:block"
        />
      </div>

      {/* Details */}
      <div className="min-w-0 lg:sticky lg:top-36 lg:self-start">
        <div className="flex items-center justify-between">
          <span className="eyebrow capitalize">{product.gender}</span>
          <StockLabel slug={product.slug} />
        </div>

        <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
          {product.title}
        </h1>

        <p className="mt-5 text-lg tabular-nums text-ink">
          {currencyFormat(product.price)}
        </p>

        <AddToCart product={product} />

        <div className="mt-12 border-t border-line pt-6">
          <h2 className="text-[10px] uppercase tracking-[0.24em] text-ash">
            Details &amp; fit
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/75">
            {product.description}
          </p>

          <ul className="mt-6 space-y-2 text-[12px] text-ash">
            <li>— Cut and sewn in small batches</li>
            <li>— Free returns within 30 days</li>
            <li>— Care instructions on the internal label</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
