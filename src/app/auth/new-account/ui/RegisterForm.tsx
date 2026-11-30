"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { login, registerUser } from "@/actions";

type FormInputs = {
  name: string;
  email: string;
  password: string;
};

export const RegisterForm = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormInputs>();

  const onSubmit = async (data: FormInputs) => {
    setErrorMessage("");
    const { name, email, password } = data;

    const resp = await registerUser(name, email, password);

    if (!resp.ok) {
      setErrorMessage(resp.message ?? "We could not create your account.");
      return;
    }

    await login(email.toLowerCase(), password);
    window.location.replace("/");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
      <div>
        <label htmlFor="name" className="field-label">
          Full name
        </label>
        <input
          id="name"
          className="field"
          type="text"
          autoComplete="name"
          {...register("name", { required: true })}
        />
        {errors.name && (
          <p className="mt-1 text-[11px] text-red-800">Your name is required.</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="field-label">
          Email address
        </label>
        <input
          id="email"
          className="field"
          type="email"
          autoComplete="email"
          {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
        />
        {errors.email && (
          <p className="mt-1 text-[11px] text-red-800">
            Enter a valid email address.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <input
          id="password"
          className="field"
          type="password"
          autoComplete="new-password"
          {...register("password", { required: true, minLength: 6 })}
        />
        {errors.password && (
          <p className="mt-1 text-[11px] text-red-800">
            Use at least 6 characters.
          </p>
        )}
      </div>

      {errorMessage && (
        <p className="text-[12px] text-red-800">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={isSubmitting ? "btn-disabled w-full" : "btn-primary w-full"}
      >
        {isSubmitting ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
};
