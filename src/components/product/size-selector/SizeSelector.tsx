import clsx from "clsx";
import type { Size } from "@/interfaces";

interface Props {
  selectedSize?: Size;
  availableSizes: Size[];
  onSizeChanged: (size: Size) => void;
}

export const SizeSelector = ({
  selectedSize,
  availableSizes,
  onSizeChanged,
}: Props) => {
  return (
    <div className="mt-8">
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="text-[10px] uppercase tracking-[0.24em] text-ash">
          Select size
        </h3>
        <span className="text-[10px] text-ash">True to size</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {availableSizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => onSizeChanged(size)}
            aria-pressed={size === selectedSize}
            className={clsx(
              "min-w-12 border px-3 py-2.5 text-[11px] tracking-[0.08em] transition-colors duration-200",
              size === selectedSize
                ? "border-ink bg-ink text-bone"
                : "border-line text-ink hover:border-ink"
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
};
