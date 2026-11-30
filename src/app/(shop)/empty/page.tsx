import Link from "next/link";
import { IoBagOutline } from "react-icons/io5";

export default function EmptyPage() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center py-24 text-center">
      <IoBagOutline size={44} className="text-ash" strokeWidth={1} />

      <h1 className="mt-8 font-display text-4xl text-ink">
        Your bag is empty
      </h1>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-ash">
        Good things take time. Explore the collection and find a piece worth
        keeping.
      </p>

      <Link href="/products" className="btn-primary mt-10">
        Explore the collection
      </Link>
    </div>
  );
}
