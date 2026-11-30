import { getCategories, getProductBySlug } from "@/actions";
import { Title } from "@/components";
import { redirect } from "next/navigation";

import { ProductForm } from "./ui/ProductForm";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function AdminProductPage({ params }: Props) {
  const { slug } = await params;

  const [product, categories] = await Promise.all([
    getProductBySlug(slug),
    getCategories(),
  ]);

  if (!product && slug !== "new") redirect("/admin/products");

  const title = slug === "new" ? "New product" : "Edit product";

  return (
    <>
      <Title title={title} subtitle="Product details and imagery" />
      <ProductForm product={product ?? {}} categories={categories} />
    </>
  );
}
