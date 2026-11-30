import { auth, signOut } from "@/auth.config";
import { Title } from "@/components";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) redirect("/auth/login?redirectTo=/profile");

  return (
    <>
      <Title title="Your account" subtitle="Profile and preferences" />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.8fr]">
        <div className="surface p-8">
          <p className="eyebrow">Account details</p>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between border-b border-line pb-4">
              <dt className="text-ash">Name</dt>
              <dd className="text-ink">{session.user.name}</dd>
            </div>
            <div className="flex justify-between border-b border-line pb-4">
              <dt className="text-ash">Email</dt>
              <dd className="text-ink">{session.user.email}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ash">Role</dt>
              <dd className="text-ink capitalize">{session.user.role}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-4">
          <div className="surface p-8">
            <h2 className="font-display text-2xl text-ink">Orders</h2>
            <p className="mt-3 text-sm text-ash">
              Review your purchases and payment status.
            </p>
            <a href="/orders" className="link-underline mt-6 inline-block text-[10px] uppercase tracking-[0.22em]">
              View orders
            </a>
          </div>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <button type="submit" className="btn-secondary w-full">
              Sign out
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
