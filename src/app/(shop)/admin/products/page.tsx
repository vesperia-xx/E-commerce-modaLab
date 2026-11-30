export const revalidate = 0;

import Link from "next/link";

import { getPaginatedProductsWithImages } from "@/actions";
import { Pagination, ProductImage, Title } from "@/components";
import { currencyFormat } from "@/utils";

interface Props {
  searchParams: Promise<{ page?: string }>;
}

export default async function AdminProductsPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const page = pageParam ? parseInt(pageParam) : 1;

  const { products, totalPages } = await getPaginatedProductsWithImages({ page });

  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-6">
        <Title title="Products" subtitle="Manage the ModaLab catalogue" />
        <Link href="/admin/product/new" className="btn-primary shrink-0">
          New product
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="table-base">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Gender</th>
              <th>Stock</th>
              <th>Sizes</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <Link href={`/admin/product/${product.slug}`}>
                    <ProductImage
                      src={product.ProductImage[0]?.url}
                      width={64}
                      height={80}
                      alt={product.title}
                      className="h-20 w-16 object-cover"
                    />
                  </Link>
                </td>
                <td>
                  <Link
                    href={`/admin/product/${product.slug}`}
                    className="link-underline text-ink"
                  >
                    {product.title}
                  </Link>
                </td>
                <td className="tabular-nums">{currencyFormat(product.price)}</td>
                <td className="capitalize text-ash">{product.gender}</td>
                <td className="tabular-nums">{product.inStock}</td>
                <td className="text-ash">{product.sizes.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination totalPages={totalPages} />
    </>
  );
}
