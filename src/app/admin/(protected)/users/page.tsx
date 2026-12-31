import { asc } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { requireAdmin } from "@/lib/auth-guards";
import {
  createUserAction,
  deleteUserAction,
  updateUserRoleAction,
} from "@/lib/admin-actions";

export const instant = false;

export default async function AdminUsersPage() {
  const { user: currentUser } = await requireAdmin();

  const rows = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      createdAt: users.createdAt,
    })
    .from(users)
    .orderBy(asc(users.createdAt));

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Users</h1>
        <p className="text-sm text-neutral-600">
          Admin only. Add editors or administrators and manage roles.
        </p>
      </div>

      <form
        action={createUserAction}
        className="p-4 bg-white border border-neutral-200 rounded-md space-y-3"
      >
        <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-700">
          Add New User
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            name="name"
            required
            placeholder="Full name"
            className="px-3 py-2 text-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
          />
          <input
            name="email"
            type="email"
            required
            placeholder="email@example.com"
            className="px-3 py-2 text-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
          />
          <input
            name="password"
            type="password"
            required
            minLength={8}
            placeholder="Password (min 8 chars)"
            className="px-3 py-2 text-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
          />
          <select
            name="role"
            defaultValue="editor"
            className="px-3 py-2 text-sm border border-neutral-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
          >
            <option value="editor">Editor (posts only)</option>
            <option value="admin">Admin (full access)</option>
          </select>
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-[#0047AB] hover:bg-[#003580] text-white text-sm font-semibold cursor-pointer"
        >
          Create User
        </button>
      </form>

      <div className="bg-white border border-neutral-200 rounded-md overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-700 uppercase text-xs tracking-wider">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {rows.map((u) => {
              const isSelf = u.id === currentUser.id;
              return (
                <tr key={u.id} className="hover:bg-neutral-50">
                  <td className="px-4 py-3 font-semibold text-neutral-900">
                    {u.name} {isSelf && <span className="text-xs text-neutral-500">(you)</span>}
                  </td>
                  <td className="px-4 py-3 text-neutral-700">{u.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${
                        u.role === "admin"
                          ? "bg-red-50 text-[#C40000]"
                          : "bg-blue-50 text-[#0047AB]"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      {!isSelf && (
                        <>
                          <form
                            action={updateUserRoleAction.bind(
                              null,
                              u.id,
                              u.role === "admin" ? "editor" : "admin"
                            )}
                          >
                            <button
                              type="submit"
                              className="px-2.5 py-1 rounded border border-neutral-300 text-xs font-medium text-neutral-800 hover:bg-neutral-100 cursor-pointer"
                            >
                              Make {u.role === "admin" ? "Editor" : "Admin"}
                            </button>
                          </form>
                          <form action={deleteUserAction.bind(null, u.id)}>
                            <button
                              type="submit"
                              className="px-2.5 py-1 rounded border border-red-300 text-xs font-medium text-[#C40000] hover:bg-red-50 cursor-pointer"
                            >
                              Delete
                            </button>
                          </form>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
