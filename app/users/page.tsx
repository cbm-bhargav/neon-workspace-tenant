// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";

// interface User {
//   id: number;
//   email: string;
//   name?: string | null;
// }

// export default function UsersPage() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [email, setEmail] = useState("");
//   const [name, setName] = useState("");

//   // Fetch users
//   const fetchUsers = async () => {
//     const res = await fetch("/api/users");
//     const data = await res.json();
//     setUsers(data);
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // Create user
//   const handleCreate = async () => {
//     if (!email) {
//       alert("Email is required");
//       return;
//     }
//     const res = await fetch("/api/users", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, name }),
//     });

//     if (res.ok) {
//       setEmail("");
//       setName("");
//       fetchUsers();
//     } else {
//       alert("Failed to create user");
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">Users</h1>

//       {/* Create User */}
//       <div className="mb-8 p-4 border rounded shadow bg-white">
//         <h2 className="text-xl font-semibold mb-4">Create User</h2>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="border p-2 rounded w-full mb-2"
//         />
//         <input
//           type="text"
//           placeholder="Name (optional)"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="border p-2 rounded w-full mb-4"
//         />
//         <button
//           onClick={handleCreate}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Create
//         </button>
//       </div>

//       {/* Users List */}
//       <div className="bg-white rounded shadow p-4">
//         <h2 className="text-xl font-semibold mb-4">Users List</h2>

//         {users.length === 0 && <p>No users found.</p>}

//         <ul>
//           {users.map((user) => (
//             <li
//               key={user.id}
//               className="flex justify-between items-center border-b py-2"
//             >
//               <div>
//                 <span className="font-semibold">{user.email}</span>{" "}
//                 <span className="text-gray-600">{user.name || "-"}</span>
//               </div>
//               <Link
//                 href={`/users/${user.id}`}
//                 className="text-blue-600 hover:underline"
//               >
//                 View / Edit
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

interface User {
  id: number;
  email: string;
  name?: string | null;
}

export default function UsersPage() {
  const searchParams = useSearchParams();
  const workspace = searchParams.get("workspace");

  const [users, setUsers] = useState<User[]>([]);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const fetchUsers = async () => {
    if (!workspace) return;
    const res = await fetch("/api/users", {
      headers: { "x-workspace": workspace },
    });
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, [workspace]);

  const handleCreate = async () => {
    if (!email) {
      alert("Email is required");
      return;
    }
    const res = await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-workspace": workspace || "",
      },
      body: JSON.stringify({ email, name }),
    });

    if (res.ok) {
      setEmail("");
      setName("");
      fetchUsers();
    } else {
      alert("Failed to create user");
    }
  };

  if (!workspace) return <p className="p-6">No workspace selected.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex flex-row justify-between">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Users – {workspace}
        </h1>
        <Link
          href={`/`}
          className="text-blue-600 hover:underline"
        >
          - Back to Home
        </Link>
      </div>
      {/* Create User */}
      <div className="mb-8 p-4 border rounded shadow bg-white">
        <h2 className="text-xl font-semibold mb-4">Create User</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          placeholder="Name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full mb-4"
        />
        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Create
        </button>
      </div>

      {/* Users List */}
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-xl font-semibold mb-4">Users List</h2>

        {users.length === 0 && <p>No users found.</p>}

        <ul>
          {users.map((user) => (
            <li
              key={user.id}
              className="flex justify-between items-center border-b py-2"
            >
              <div>
                <span className="font-semibold">{user.email}</span>{" "}
                <span className="text-gray-600">{user.name || "-"}</span>
              </div>
              <Link
                href={`/users/${user.id}?workspace=${workspace}`}
                className="text-blue-600 hover:underline"
              >
                View / Edit
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
