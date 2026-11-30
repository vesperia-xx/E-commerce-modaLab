"use client";

import { useState } from "react";

import { QuantitySelector, SizeSelector } from "@/components";
import type { CartProduct, Product, Size } from "@/interfaces";
import { useCartStore } from "@/store";
import { shippingMessage } from "@/utils";

interface Props {
  product: Product;
}

export const AddToCart = ({ product }: Props) => {
  const addProductToCart = useCartStore((state) => state.addProductTocart);

  const [size, setSize] = useState<Size | undefined>();
  const [quantity, setQuantity] = useState<number>(1);
  const [posted, setPosted] = useState(false);
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    setPosted(true);
    if (!size) return;

    const cartProduct: CartProduct = {
      id: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      quantity,
      size,
      image: product.images[0],
    };

    addProductToCart(cartProduct);
    setPosted(false);
    setAdded(true);
    setQuantity(1);
    setSize(undefined);
  };

  return (
    <>
      <SizeSelector
        selectedSize={size}
        availableSizes={product.sizes}
        onSizeChanged={(selected) => {
          setSize(selected);
          setAdded(false);
        }}
      />

      <QuantitySelector quantity={quantity} onQuantityChanged={setQuantity} />

      <div className="mt-8">
        <button onClick={addToCart} className="btn-primary w-full">
          Add to bag
        </button>

        <div className="mt-3 min-h-5 text-center text-[11px]">
          {posted && !size && (
            <span className="fade-in text-red-600">
              Please select a size to continue.
            </span>
          )}
          {added && !posted && (
            <span className="fade-in text-accent">Added to your bag.</span>
          )}
        </div>
      </div>

      <p className="mt-6 border-t border-line pt-5 text-[11px] leading-relaxed text-ash">
        {shippingMessage(product.price * quantity)}
      </p>
    </>
  );
};
