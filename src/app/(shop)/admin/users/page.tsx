export const revalidate = 0;

import { redirect } from "next/navigation";

import { getPaginatedUsers } from "@/actions";
import { Pagination, Title } from "@/components";

import { UsersTable } from "./ui/UsersTable";

export default async function AdminUsersPage() {
  const { ok, users = [] } = await getPaginatedUsers();

  if (!ok) redirect("/auth/login");

  return (
    <>
      <Title title="Users" subtitle="Manage account roles" />

      <div className="overflow-x-auto">
        <UsersTable users={users} />
      </div>

      <Pagination totalPages={1} />
    </>
  );
}
