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
        <h3 className="text-[13px] font-medium text-ink">Select size</h3>
        <span className="text-[12px] text-ash">True to size</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {availableSizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => onSizeChanged(size)}
            aria-pressed={size === selectedSize}
            className={clsx(
              "min-w-12 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200",
              size === selectedSize
                ? "border-accent bg-accent text-white shadow-[0_8px_20px_rgba(47,91,255,0.2)]"
                : "border-line bg-white text-ink hover:border-accent hover:text-accent"
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
};
