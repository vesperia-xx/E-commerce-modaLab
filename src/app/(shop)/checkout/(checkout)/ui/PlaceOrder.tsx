"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import clsx from "clsx";

import { OrderSummaryRows } from "@/components";
import { placeOrder } from "@/actions";
import { useShallow } from "zustand/react/shallow";

import { useAddressStore, useCartStore } from "@/store";

export const PlaceOrder = () => {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const address = useAddressStore((state) => state.address);
  const { itemsInCart, subTotal, tax, total } = useCartStore(
    useShallow((state) => state.getSummaryInformation())
  );
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const onPlaceOrder = async () => {
    setIsPlacingOrder(true);
    setErrorMessage("");

    const productsToOrder = cart.map((product) => ({
      productId: product.id,
      quantity: product.quantity,
      size: product.size,
    }));

    const resp = await placeOrder(productsToOrder, address);

    if (!resp.ok) {
      setIsPlacingOrder(false);
      setErrorMessage(resp.message ?? "We could not place your order.");
      return;
    }

    clearCart();
    router.replace(`/orders/${resp.order?.id}`);
  };

  if (!loaded) {
    return <p className="py-8 text-sm text-ash">Loading review…</p>;
  }

  return (
    <aside className="surface h-fit p-7">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-2xl text-ink">Delivery</h2>
        <Link
          href="/checkout/address"
          className="link-underline text-[10px] uppercase tracking-[0.2em] text-ash"
        >
          Edit
        </Link>
      </div>

      <div className="mt-5 space-y-0.5 text-sm text-ink/80">
        <p className="font-medium text-ink">
          {address.firstName} {address.lastName}
        </p>
        <p>{address.address}</p>
        {address.address2 && <p>{address.address2}</p>}
        <p>
          {address.postalCode} {address.city}
        </p>
        <p>{address.country}</p>
        <p>{address.phone}</p>
      </div>

      <div className="my-8 h-px w-full bg-line" />

      <h2 className="font-display text-2xl text-ink">Summary</h2>
      <div className="mt-5">
        <OrderSummaryRows {...{ itemsInCart, subTotal, tax, total }} showShipping />
      </div>

      <p className="mt-8 text-[10px] leading-relaxed text-ash">
        By placing this order you agree to our terms and privacy policy. Payment
        is processed securely through PayPal.
      </p>

      {errorMessage && (
        <p className="mt-4 text-[12px] text-red-800">{errorMessage}</p>
      )}

      <button
        onClick={onPlaceOrder}
        disabled={isPlacingOrder}
        className={clsx(
          "mt-5 w-full",
          isPlacingOrder ? "btn-disabled" : "btn-primary"
        )}
      >
        {isPlacingOrder ? "Placing order…" : "Place order"}
      </button>
    </aside>
  );
};
