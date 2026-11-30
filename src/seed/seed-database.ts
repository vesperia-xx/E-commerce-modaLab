import 'dotenv/config';
import prisma from '../lib/prisma';
import { initialData } from './seed';
import { countries } from './seed-countries';

async function main() {
  if (
    process.env.NODE_ENV === 'production' &&
    process.env.ALLOW_SEED !== 'true'
  ) {
    console.log(
      'Seed skipped in production. Set ALLOW_SEED=true to run it explicitly.'
    );
    return;
  }

  // 1. Clear existing records (respecting relations)
  await prisma.orderAddress.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();

  await prisma.userAddress.deleteMany();
  await prisma.user.deleteMany();
  await prisma.country.deleteMany();

  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  const { categories, products, users } = initialData;

  await prisma.user.createMany({ data: users });
  await prisma.country.createMany({ data: countries });

  await prisma.category.createMany({
    data: categories.map((name) => ({ name })),
  });

  const categoriesDB = await prisma.category.findMany();
  const categoriesMap = categoriesDB.reduce(
    (map, category) => {
      map[category.name.toLowerCase()] = category.id;
      return map;
    },
    {} as Record<string, string>
  );

  // 2. Products + images
  for (const product of products) {
    const { type, images, ...rest } = product;

    const dbProduct = await prisma.product.create({
      data: {
        ...rest,
        categoryId: categoriesMap[type.toLowerCase()],
      },
    });

    await prisma.productImage.createMany({
      data: images.map((url) => ({
        url,
        productId: dbProduct.id,
      })),
    });
  }

  console.log(
    `Seed complete: ${users.length} users, ${categories.length} categories, ${products.length} products.`
  );
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
