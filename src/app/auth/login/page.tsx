import Link from "next/link";

import { LoginForm } from "./ui/LoginForm";

export default function LoginPage() {
  return (
    <div>
      <p className="eyebrow">Welcome back</p>
      <h1 className="mt-4 font-display text-4xl text-ink">Sign in</h1>
      <p className="mt-3 text-sm text-ash">
        Access your orders, saved address, and checkout.
      </p>

      <LoginForm />

      <p className="mt-8 text-center text-sm text-ash">
        New to ModaLab?{" "}
        <Link href="/auth/new-account" className="link-underline text-ink">
          Create an account
        </Link>
      </p>
    </div>
  );
}
