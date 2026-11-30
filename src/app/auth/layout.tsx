import { auth } from "@/auth.config";
import { redirect } from "next/navigation";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (session?.user) redirect("/");

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-20">
      <div className="surface w-full max-w-md p-8 sm:p-10">{children}</div>
    </main>
  );
}
