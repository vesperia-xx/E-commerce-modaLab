import Link from "next/link";

export const PageNotFound = () => (
  <div className="flex min-h-[65vh] flex-col items-center justify-center py-24 text-center">
    <p className="font-display text-7xl text-ash/35">404</p>
    <h1 className="mt-6 font-display text-3xl text-ink">This piece is missing</h1>
    <p className="mt-3 max-w-sm text-sm leading-relaxed text-ash">
      The page you were looking for has moved, or never existed.
    </p>
    <Link href="/" className="btn-primary mt-10">
      Return home
    </Link>
  </div>
);
