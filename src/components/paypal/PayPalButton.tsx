"use client";

import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import {
  type CreateOrderData,
  type CreateOrderActions,
  type OnApproveData,
  type OnApproveActions,
} from "@paypal/paypal-js";

import { paypalCheckPayment, setTransactionId } from "@/actions";

interface Props {
  orderId: string;
  amount: number;
}

export const PayPalButton = ({ orderId, amount }: Props) => {
  const [{ isPending }] = usePayPalScriptReducer();
  const roundedAmount = Math.round(amount * 100) / 100;

  if (isPending) {
    return (
      <div className="animate-pulse space-y-2 py-4" aria-label="Loading payment options">
        <div className="h-10 rounded-full bg-bone-deep" />
        <div className="h-10 rounded-full bg-bone-deep" />
      </div>
    );
  }

  const createOrder = async (
    _data: CreateOrderData,
    actions: CreateOrderActions
  ): Promise<string> => {
    return actions.order.create({
      intent: "CAPTURE",
      purchase_units: [
        {
          invoice_id: orderId,
          amount: { currency_code: "USD", value: roundedAmount.toString() },
        },
      ],
    });
  };

  const onApprove = async (data: OnApproveData, actions: OnApproveActions) => {
    const details = await actions.order?.capture();
    if (!details) return;

    await setTransactionId(orderId, details.id ?? orderId);
    await paypalCheckPayment(orderId);
  };

  return (
    <div className="min-h-20">
      <PayPalButtons
        createOrder={createOrder}
        onApprove={onApprove}
        style={{ layout: "vertical", shape: "rect", color: "blue" }}
      />
    </div>
  );
};
