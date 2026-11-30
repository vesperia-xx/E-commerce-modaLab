import clsx from "clsx";
import { IoCardOutline } from "react-icons/io5";

interface Props {
  isPaid: boolean;
}

export const OrderStatus = ({ isPaid }: Props) => {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-medium",
        isPaid
          ? "bg-accent/10 text-accent"
          : "border border-line bg-white text-ash"
      )}
    >
      <IoCardOutline size={16} />
      {isPaid ? "Paid" : "Awaiting payment"}
    </div>
  );
};
