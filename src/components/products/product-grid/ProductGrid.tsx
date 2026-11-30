import { Product } from "@/interfaces";
import { ProductGridItem } from "./ProductGridItem";

interface Props {
  products: Product[];
}

export const ProductGrid = ({ products }: Props) => {
  if (products.length === 0) {
    return (
      <div className="border-t border-line py-24 text-center">
        <p className="font-display text-2xl text-ink">Nothing here yet.</p>
        <p className="mt-2 text-sm text-ash">
          New pieces are on the way — check back shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
      {products.map((product) => (
        <ProductGridItem key={product.slug} product={product} />
      ))}
    </div>
  );
};
