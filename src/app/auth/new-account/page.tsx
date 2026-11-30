import Link from "next/link";

import { RegisterForm } from "./ui/RegisterForm";

export default function NewAccountPage() {
  return (
    <div>
      <p className="eyebrow">Join ModaLab</p>
      <h1 className="mt-4 font-display text-4xl text-ink">Create an account</h1>
      <p className="mt-3 text-sm text-ash">
        Save your details and move through checkout faster.
      </p>

      <RegisterForm />

      <p className="mt-8 text-center text-sm text-ash">
        Already have an account?{" "}
        <Link href="/auth/login" className="link-underline text-ink">
          Sign in
        </Link>
      </p>
    </div>
  );
}
