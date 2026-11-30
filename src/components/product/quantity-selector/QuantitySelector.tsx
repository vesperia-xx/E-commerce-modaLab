"use client";

import { IoAddOutline, IoRemoveOutline } from "react-icons/io5";

interface Props {
  quantity: number;
  onQuantityChanged: (value: number) => void;
}

export const QuantitySelector = ({ quantity, onQuantityChanged }: Props) => {
  const onValueChanged = (value: number) => {
    if (quantity + value < 1) return;
    onQuantityChanged(quantity + value);
  };

  return (
    <div className="mt-8">
      <h3 className="mb-4 text-[13px] font-medium text-ink">Quantity</h3>

      <div className="inline-flex items-center rounded-full border border-line bg-white">
        <button
          type="button"
          onClick={() => onValueChanged(-1)}
          aria-label="Decrease quantity"
          className="px-4 py-2.5 text-ink transition-colors hover:text-accent"
        >
          <IoRemoveOutline size={16} />
        </button>

        <span className="w-8 text-center text-sm font-medium tabular-nums">
          {quantity}
        </span>

        <button
          type="button"
          onClick={() => onValueChanged(1)}
          aria-label="Increase quantity"
          className="px-4 py-2.5 text-ink transition-colors hover:text-accent"
        >
          <IoAddOutline size={16} />
        </button>
      </div>
    </div>
  );
};
