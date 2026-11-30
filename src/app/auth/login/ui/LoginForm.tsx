"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { IoInformationOutline } from "react-icons/io5";

import { authenticate } from "@/actions";

export const LoginForm = () => {
  const [state, dispatch] = useActionState(authenticate, undefined);

  useEffect(() => {
    if (state === "Success") window.location.replace("/");
  }, [state]);

  return (
    <form action={dispatch} className="mt-10 space-y-6">
      <div>
        <label htmlFor="email" className="field-label">
          Email address
        </label>
        <input
          id="email"
          className="field"
          type="email"
          name="email"
          autoComplete="email"
          required
        />
      </div>

      <div>
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <input
          id="password"
          className="field"
          type="password"
          name="password"
          autoComplete="current-password"
          required
        />
      </div>

      <div aria-live="polite" aria-atomic="true">
        {state === "CredentialsSignin" && (
          <p className="flex items-center gap-2 text-[12px] text-red-600">
            <IoInformationOutline size={16} />
            Incorrect email or password.
          </p>
        )}
      </div>

      <LoginButton />
    </form>
  );
};

function LoginButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={pending ? "btn-disabled w-full" : "btn-primary w-full"}
    >
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}
