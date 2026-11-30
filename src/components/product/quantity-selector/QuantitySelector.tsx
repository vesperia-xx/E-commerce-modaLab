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
      <h3 className="mb-4 text-[10px] uppercase tracking-[0.24em] text-ash">
        Quantity
      </h3>

      <div className="inline-flex items-center border border-line">
        <button
          type="button"
          onClick={() => onValueChanged(-1)}
          aria-label="Decrease quantity"
          className="p-3 text-ink transition-opacity hover:opacity-50"
        >
          <IoRemoveOutline size={16} />
        </button>

        <span className="w-10 text-center text-sm tabular-nums">{quantity}</span>

        <button
          type="button"
          onClick={() => onValueChanged(1)}
          aria-label="Increase quantity"
          className="p-3 text-ink transition-opacity hover:opacity-50"
        >
          <IoAddOutline size={16} />
        </button>
      </div>
    </div>
  );
};
