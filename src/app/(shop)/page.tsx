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

      <section className="pt-16 sm:pt-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="eyebrow">
              {isFirstPage ? "Autumn / Winter 2026" : `Page ${page}`}
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
              {isFirstPage ? "The collection" : "Continue browsing"}
            </h2>
          </div>

          <Link
            href="/products"
            className="link-underline text-[10px] uppercase tracking-[0.24em] text-ink"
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
    <section className="grid items-stretch gap-8 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      <div className="flex flex-col justify-center py-6 lg:py-16">
        <p className="eyebrow">Est. 2026 — Small batch</p>

        <h1 className="mt-6 font-display text-[13vw] leading-[0.9] tracking-[-0.02em] text-ink sm:text-6xl lg:text-7xl">
          Modern
          <br />
          essentials,
          <br />
          <span className="text-bronze">engineered.</span>
        </h1>

        <p className="mt-8 max-w-md text-sm leading-relaxed text-ash">
          A quiet wardrobe of considered pieces — heavyweight cottons, washed
          linen, fine merino. Cut for the long run, not the season.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/products" className="btn-primary">
            Shop the collection
          </Link>
          <Link
            href="/gender/women"
            className="link-underline text-[10px] uppercase tracking-[0.24em] text-ink"
          >
            New in women
          </Link>
        </div>

        <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-8">
          {[
            ["Materials", "Organic & traceable"],
            ["Production", "Small batch"],
            ["Delivery", "Worldwide"],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="text-[9px] uppercase tracking-[0.24em] text-ash">
                {term}
              </dt>
              <dd className="mt-2 text-[13px] text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative aspect-[4/5] w-full overflow-hidden bg-bone-deep lg:aspect-auto lg:min-h-[640px]">
        <Image
          src={HERO_IMAGE}
          alt="ModaLab autumn winter collection"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute bottom-5 left-5 bg-bone/90 px-4 py-2">
          <p className="text-[9px] uppercase tracking-[0.26em] text-ink">
            The wool edit — 12 pieces
          </p>
        </div>
      </div>
    </section>
  );
}
