export const FREE_SHIPPING_THRESHOLD = 150;

export const shippingMessage = (subTotal: number) =>
  subTotal >= FREE_SHIPPING_THRESHOLD
    ? "Complimentary shipping included on this order."
    : "Complimentary shipping on orders over $150.";
