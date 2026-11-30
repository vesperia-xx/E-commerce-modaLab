"use client";

import { changeUserRole } from "@/actions";
import type { User } from "@/interfaces";

interface Props {
  users: User[];
}

export const UsersTable = ({ users }: Props) => {
  return (
    <table className="table-base">
      <thead>
        <tr>
          <th>Email</th>
          <th>Full name</th>
          <th>Role</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td className="text-ink">{user.email}</td>
            <td className="text-ash">{user.name}</td>
            <td>
              <select
                value={user.role}
                onChange={(event) => changeUserRole(user.id, event.target.value)}
                className="field w-auto py-2"
              >
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
