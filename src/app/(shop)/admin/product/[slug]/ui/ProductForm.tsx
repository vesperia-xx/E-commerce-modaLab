"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import clsx from "clsx";

import { createUpdateProduct, deleteProductImage } from "@/actions";
import { ProductImage } from "@/components";
import type {
  Category,
  Product,
  ProductImage as ProductWithImage,
} from "@/interfaces";

interface Props {
  product: Partial<Product> & { ProductImage?: ProductWithImage[] };
  categories: Category[];
}

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

interface FormInputs {
  title: string;
  slug: string;
  description: string;
  price: number;
  inStock: number;
  sizes: string[];
  tags: string;
  gender: "men" | "women" | "kid" | "unisex";
  categoryId: string;
  images?: FileList;
}

export const ProductForm = ({ product, categories }: Props) => {
  const router = useRouter();

  const {
    handleSubmit,
    register,
    formState: { isValid },
    getValues,
    setValue,
    watch,
  } = useForm<FormInputs>({
    mode: "onChange",
    defaultValues: {
      ...product,
      tags: product.tags?.join(", ") ?? "",
      sizes: product.sizes ?? [],
      images: undefined,
    },
  });

  watch("sizes");

  const onSizeChanged = (size: string) => {
    const selected = new Set(getValues("sizes"));
    selected.has(size) ? selected.delete(size) : selected.add(size);
    setValue("sizes", Array.from(selected));
  };

  const onSubmit = async (data: FormInputs) => {
    const formData = new FormData();
    const { images, ...productToSave } = data;

    if (product.id) formData.append("id", product.id);

    formData.append("title", productToSave.title);
    formData.append("slug", productToSave.slug);
    formData.append("description", productToSave.description);
    formData.append("price", productToSave.price.toString());
    formData.append("inStock", productToSave.inStock.toString());
    formData.append("sizes", productToSave.sizes.toString());
    formData.append("tags", productToSave.tags);
    formData.append("categoryId", productToSave.categoryId);
    formData.append("gender", productToSave.gender);

    if (images) {
      for (let i = 0; i < images.length; i++) {
        formData.append("images", images[i]);
      }
    }

    const { ok, product: updatedProduct } = await createUpdateProduct(formData);

    if (!ok) {
      alert("The product could not be saved.");
      return;
    }

    router.replace(`/admin/product/${updatedProduct?.slug}`);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 gap-10 lg:grid-cols-2"
    >
      <div className="space-y-5">
        <Field label="Title">
          <input className="field" {...register("title", { required: true })} />
        </Field>

        <Field label="Slug">
          <input className="field" {...register("slug", { required: true })} />
        </Field>

        <Field label="Description">
          <textarea
            rows={5}
            className="field"
            {...register("description", { required: true })}
          />
        </Field>

        <div className="grid grid-cols-2 gap-5">
          <Field label="Price (USD)">
            <input
              type="number"
              step="0.01"
              className="field"
              {...register("price", { required: true, min: 0 })}
            />
          </Field>

          <Field label="Inventory">
            <input
              type="number"
              className="field"
              {...register("inStock", { required: true, min: 0 })}
            />
          </Field>
        </div>

        <Field label="Tags (comma separated)">
          <input className="field" {...register("tags", { required: true })} />
        </Field>

        <div className="grid grid-cols-2 gap-5">
          <Field label="Gender">
            <select className="field" {...register("gender", { required: true })}>
              <option value="">Select</option>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="kid">Kids</option>
              <option value="unisex">Unisex</option>
            </select>
          </Field>

          <Field label="Category">
            <select
              className="field"
              {...register("categoryId", { required: true })}
            >
              <option value="">Select</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <span className="field-label">Sizes</span>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => onSizeChanged(size)}
                className={clsx(
                  "min-w-12 border px-3 py-2 text-[11px] tracking-[0.08em] transition-colors",
                  getValues("sizes").includes(size)
                    ? "border-ink bg-ink text-bone"
                    : "border-line text-ink hover:border-ink"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <Field label="Images">
          <input
            type="file"
            {...register("images")}
            multiple
            className="field"
            accept="image/png, image/jpeg, image/avif, image/webp"
          />
        </Field>

        <div className="grid grid-cols-3 gap-3">
          {product.ProductImage?.map((image) => (
            <div key={image.id}>
              <ProductImage
                alt={product.title ?? ""}
                src={image.url}
                width={240}
                height={320}
                className="h-32 w-full object-cover"
              />
              <button
                type="button"
                onClick={() => deleteProductImage(image.id, image.url)}
                className="mt-2 w-full border border-line py-2 text-[10px] uppercase tracking-[0.2em] text-ash transition-colors hover:border-red-800 hover:text-red-800"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className={isValid ? "btn-primary w-full" : "btn-disabled w-full"}
        >
          Save product
        </button>
      </div>
    </form>
  );
};

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <span className="field-label">{label}</span>
      {children}
    </div>
  );
}
