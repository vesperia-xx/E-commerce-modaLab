"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";

import type { Address, Country } from "@/interfaces";
import { useAddressStore } from "@/store";
import { deleteUserAddress, setUserAddress } from "@/actions";

type FormInputs = {
  firstName: string;
  lastName: string;
  address: string;
  address2?: string;
  postalCode: string;
  city: string;
  country: string;
  phone: string;
  rememberAddress: boolean;
};

interface Props {
  countries: Country[];
  userStoredAddress?: Partial<Address>;
}

export const AddressForm = ({ countries, userStoredAddress = {} }: Props) => {
  const router = useRouter();

  const {
    handleSubmit,
    register,
    formState: { isValid },
    reset,
  } = useForm<FormInputs>({
    mode: "onChange",
    defaultValues: {
      ...(userStoredAddress as FormInputs),
      rememberAddress: false,
    },
  });

  const { data: session } = useSession({ required: true });

  const setAddress = useAddressStore((state) => state.setAddress);
  const address = useAddressStore((state) => state.address);

  useEffect(() => {
    if (address.firstName) reset(address);
  }, [address, reset]);

  const onSubmit = async (data: FormInputs) => {
    const { rememberAddress, ...restAddress } = data;

    setAddress(restAddress);

    if (rememberAddress) {
      await setUserAddress(restAddress, session!.user.id);
    } else {
      await deleteUserAddress(session!.user.id);
    }

    router.push("/checkout");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2"
    >
      <Field label="First name">
        <input className="field" {...register("firstName", { required: true })} />
      </Field>

      <Field label="Last name">
        <input className="field" {...register("lastName", { required: true })} />
      </Field>

      <Field label="Address">
        <input className="field" {...register("address", { required: true })} />
      </Field>

      <Field label="Apartment, suite (optional)">
        <input className="field" {...register("address2")} />
      </Field>

      <Field label="Postal code">
        <input className="field" {...register("postalCode", { required: true })} />
      </Field>

      <Field label="City">
        <input className="field" {...register("city", { required: true })} />
      </Field>

      <Field label="Country">
        <select className="field" {...register("country", { required: true })}>
          <option value="">Select a country</option>
          {countries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Phone">
        <input className="field" type="tel" {...register("phone", { required: true })} />
      </Field>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            {...register("rememberAddress")}
            className="h-4 w-4 accent-[#8c6a46]"
          />
          <span className="text-[11px] uppercase tracking-[0.18em] text-ash">
            Save this address for next time
          </span>
        </label>

        <button
          type="submit"
          disabled={!isValid}
          className={`mt-8 w-full sm:w-1/2 ${isValid ? "btn-primary" : "btn-disabled"}`}
        >
          Continue to review
        </button>
      </div>
    </form>
  );
};

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <span className="field-label">{label}</span>
      {children}
    </div>
  );
}
