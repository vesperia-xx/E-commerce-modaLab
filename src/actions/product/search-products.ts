"use server";

import prisma from "@/lib/prisma";

export const searchProducts = async (term: string) => {
  const query = term.trim();

  if (!query) {
    return { products: [] };
  }

  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 1);

  const products = await prisma.product.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
        { tags: { hasSome: words.length ? words : [query.toLowerCase()] } },
      ],
    },
    include: {
      ProductImage: {
        take: 2,
        select: { url: true },
      },
    },
    take: 24,
  });

  return {
    products: products.map((product) => ({
      ...product,
      images: product.ProductImage.map((image) => image.url),
    })),
  };
};
