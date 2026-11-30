import clsx from "clsx";
import { IoCardOutline } from "react-icons/io5";

interface Props {
  isPaid: boolean;
}

export const OrderStatus = ({ isPaid }: Props) => {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2 px-3 py-2 text-[10px] uppercase tracking-[0.2em]",
        isPaid ? "bg-ink text-bone" : "border border-line text-ash"
      )}
    >
      <IoCardOutline size={16} />
      {isPaid ? "Paid" : "Awaiting payment"}
    </div>
  );
};
