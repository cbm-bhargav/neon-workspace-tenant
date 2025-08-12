"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface User {
  id: number;
  email: string;
  name?: string | null;
}

const WORKSPACES = [
  { id: "workspace1", name: "Workspace 1" },
  { id: "workspace2", name: "Workspace 2" },
  { id: "workspace3", name: "Workspace 3" },
];

export default function WorkspacesDashboard() {
  const [data, setData] = useState<Record<string, User[]>>({});

  // Fetch users for all workspaces in parallel
  const fetchAllWorkspaces = async () => {
    const results = await Promise.all(
      WORKSPACES.map(async (ws) => {
        const res = await fetch("/api/users", {
          headers: { "x-workspace": ws.id },
        });
        const users = res.ok ? await res.json() : [];
        return { ws: ws.id, users };
      })
    );

    // Convert to an object keyed by workspace id
    const workspaceData: Record<string, User[]> = {};
    results.forEach(({ ws, users }) => {
      workspaceData[ws] = users;
    });
    setData(workspaceData);
  };

  useEffect(() => {
    fetchAllWorkspaces();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Workspace Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {WORKSPACES.map((workspace) => (
          <div
            key={workspace.id}
            className="bg-white rounded shadow p-4 flex flex-col"
          >
            <h2 className="text-xl font-semibold mb-4">{workspace.name}</h2>

            {/* Users */}
            <ul className="flex-1">
              {data[workspace.id]?.length ? (
                data[workspace.id].map((user) => (
                  <li
                    key={user.id}
                    className="border-b py-2 text-sm text-gray-700"
                  >
                    {user.email}
                  </li>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No users found.</p>
              )}
            </ul>

            {/* Manage Button */}
            <Link
              href={`/users?workspace=${workspace.id}`}
              className="mt-4 block text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Manage
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
