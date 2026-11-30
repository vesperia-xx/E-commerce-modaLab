import { searchProducts } from "@/actions";
import { ProductGrid, Title } from "@/components";

interface Props {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const term = q.trim();

  const { products } = term ? await searchProducts(term) : { products: [] };

  return (
    <>
      <Title title="Search" subtitle="Find a piece in the collection" />

      <form action="/search" method="get" className="mb-14 max-w-xl">
        <label htmlFor="q" className="field-label">
          What are you looking for?
        </label>
        <div className="flex gap-3">
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={term}
            placeholder="Try “linen”, “knit” or “tote”"
            className="field"
          />
          <button type="submit" className="btn-primary shrink-0">
            Search
          </button>
        </div>
      </form>

      {term && (
        <p className="eyebrow mb-8">
          {products.length} {products.length === 1 ? "result" : "results"} for “{term}”
        </p>
      )}

      {term && products.length === 0 && (
        <div className="border-t border-line py-20 text-center">
          <p className="font-display text-2xl text-ink">No pieces found.</p>
          <p className="mt-2 text-sm text-ash">
            Try a fabric, a category, or a broader term.
          </p>
        </div>
      )}

      {products.length > 0 && <ProductGrid products={products} />}
    </>
  );
}
