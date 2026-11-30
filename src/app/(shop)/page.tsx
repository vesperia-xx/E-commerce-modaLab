export const revalidate = 60;

import Image from "next/image";
import Link from "next/link";

import { getPaginatedProductsWithImages } from "@/actions";
import { Pagination, ProductGrid } from "@/components";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1678700266327-8959be9622fd?auto=format&fit=crop&w=1200&h=1600&q=80";

interface Props {
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function Home({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const page = pageParam ? parseInt(pageParam) : 1;

  const { products, totalPages } = await getPaginatedProductsWithImages({
    page,
  });

  const isFirstPage = page <= 1;

  return (
    <>
      {isFirstPage && <Hero />}

      <section className="pt-20 sm:pt-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">
              {isFirstPage ? "Autumn / winter 2026" : `Page ${page}`}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
              {isFirstPage ? "The collection" : "Continue browsing"}
            </h2>
          </div>

          <Link
            href="/products"
            className="link-underline text-[13px] font-medium text-ink hover:text-accent"
          >
            View all pieces
          </Link>
        </div>

        <ProductGrid products={products} />
      </section>

      <Pagination totalPages={totalPages} />
    </>
  );
}

function Hero() {
  return (
    <section className="grid items-stretch gap-10 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      <div className="flex flex-col justify-center py-6 lg:py-14">
        <p className="eyebrow">Modern essentials, engineered.</p>

        <h1 className="mt-5 text-[clamp(3.25rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-ink">
          Everyday,
          <br />
          refined<span className="text-accent">.</span>
        </h1>

        <p className="mt-8 max-w-md text-[15px] leading-relaxed text-ash">
          A quiet wardrobe of considered pieces — heavyweight cottons, washed
          linen, fine merino. Cut for the long run, not the season.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link href="/products" className="btn-primary">
            Shop the collection
          </Link>
          <Link href="/gender/women" className="btn-secondary">
            New in women
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {["Organic cotton", "Washed linen", "Fine merino"].map((material) => (
            <span
              key={material}
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] text-ash"
            >
              {material}
            </span>
          ))}
        </div>
      </div>

      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-bone-deep lg:aspect-auto lg:min-h-[660px]">
        <Image
          src={HERO_IMAGE}
          alt="ModaLab essentials collection"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-[12px] font-medium text-ink backdrop-blur-sm">
          The wool edit — 12 pieces
        </div>
      </div>
    </section>
  );
}
