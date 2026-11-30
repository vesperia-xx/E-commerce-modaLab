"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { OrderSummaryRows } from "@/components";
import { useShallow } from "zustand/react/shallow";

import { useCartStore } from "@/store";

export const OrderSummary = () => {
  const router = useRouter();

  const [loaded, setLoaded] = useState(false);
  const { itemsInCart, subTotal, tax, total } = useCartStore(
    useShallow((state) => state.getSummaryInformation())
  );

  useEffect(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (itemsInCart === 0 && loaded) {
      router.replace("/empty");
    }
  }, [itemsInCart, loaded, router]);

  if (!loaded) {
    return <p className="py-8 text-sm text-ash">Loading summary…</p>;
  }

  return <OrderSummaryRows {...{ itemsInCart, subTotal, tax, total }} showShipping />;
};

export const CheckoutLink = () => (
  <Link href="/checkout/address" className="btn-primary mt-8 w-full">
    Continue to checkout
  </Link>
);
