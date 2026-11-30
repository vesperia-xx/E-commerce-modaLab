export const revalidate = 60;

import { notFound, redirect } from "next/navigation";

import { getPaginatedProductsWithImages } from "@/actions";
import { Pagination, ProductGrid, Title } from "@/components";

import { Gender } from "@/generated/prisma/client";

interface Props {
  params: Promise<{
    gender: string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
}

const LABELS: Record<string, { title: string; note: string }> = {
  men: { title: "Men", note: "Considered tailoring, knitwear and everyday cotton." },
  women: { title: "Women", note: "Fluid layers, fine knits and quiet silhouettes." },
  kid: { title: "Kids", note: "Soft, durable pieces made for play." },
  unisex: { title: "Unisex", note: "Shared cuts, built to be worn by anyone." },
};

export default async function GenderByPage({ params, searchParams }: Props) {
  const { gender } = await params;
  const { page: pageParam } = await searchParams;

  const label = LABELS[gender];
  if (!label) notFound();

  const page = pageParam ? parseInt(pageParam) : 1;

  const { products, totalPages } = await getPaginatedProductsWithImages({
    page,
    gender: gender as Gender,
  });

  // Guard against out-of-range pages instead of redirecting onto ourselves.
  if (products.length === 0 && page > 1) {
    redirect(`/gender/${gender}`);
  }

  return (
    <>
      <Title
        title={label.title}
        subtitle={`${products.length} pieces — ${label.note}`}
      />

      <ProductGrid products={products} />

      <Pagination totalPages={totalPages} />
    </>
  );
}
