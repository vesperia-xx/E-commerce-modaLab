"use client";

import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { SessionProvider } from "next-auth/react";

interface Props {
  children: React.ReactNode;
}

const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

export const Providers = ({ children }: Props) => {
  if (!clientId) {
    return <SessionProvider>{children}</SessionProvider>;
  }

  return (
    <PayPalScriptProvider
      options={{ clientId, intent: "capture", currency: "USD" }}
    >
      <SessionProvider>{children}</SessionProvider>
    </PayPalScriptProvider>
  );
};
