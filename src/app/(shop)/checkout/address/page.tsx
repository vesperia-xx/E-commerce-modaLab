import { Title } from "@/components";
import { AddressForm } from "./ui/AddressForm";

import { getCountries, getUserAddress } from "@/actions";
import { auth } from "@/auth.config";

export default async function AddressPage() {
  const countries = await getCountries();
  const session = await auth();

  if (!session?.user) {
    return (
      <div className="border-t border-line py-20 text-center">
        <Title title="Address" subtitle="Where should we send your order?" />
        <p className="mt-4 font-display text-2xl">Please sign in to continue.</p>
      </div>
    );
  }

  const userAddress = (await getUserAddress(session.user.id)) ?? undefined;

  return (
    <>
      <Title title="Address" subtitle="Where should we send your order?" />
      <div className="mx-auto max-w-3xl">
        <AddressForm countries={countries} userStoredAddress={userAddress} />
      </div>
    </>
  );
}
