// "use client";

// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// interface User {
//   id: number;
//   email: string;
//   name?: string | null;
// }

// interface Props {
//   params: { id: string };
// }

// export default function UserDetailPage({ params }: Props) {
//   const router = useRouter();
//   const userId = Number(params.id);

//   const [user, setUser] = useState<User | null>(null);
//   const [email, setEmail] = useState("");
//   const [name, setName] = useState("");
//   const [loading, setLoading] = useState(true);

//   // Fetch user by id
//   const fetchUser = async () => {
//     setLoading(true);
//     const res = await fetch(`/api/users/${userId}`);
//     if (res.ok) {
//       const data = await res.json();
//       setUser(data);
//       setEmail(data.email);
//       setName(data.name || "");
//     } else {
//       alert("User not found");
//       router.push("/users");
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     if (!isNaN(userId)) {
//       fetchUser();
//     } else {
//       alert("Invalid user ID");
//       router.push("/users");
//     }
//   }, [userId]);

//   // Update user
//   const handleUpdate = async () => {
//     const res = await fetch(`/api/users/${userId}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, name }),
//     });

//     if (res.ok) {
//       alert("User updated");
//       fetchUser();
//     } else {
//       alert("Failed to update user");
//     }
//   };

//   // Delete user
//   const handleDelete = async () => {
//     if (!confirm("Are you sure you want to delete this user?")) return;

//     const res = await fetch(`/api/users/${userId}`, {
//       method: "DELETE",
//     });

//     if (res.ok) {
//       alert("User deleted");
//       router.push("/users");
//     } else {
//       alert("Failed to delete user");
//     }
//   };

//   if (loading) return <p className="p-6 text-center">Loading...</p>;

//   return (
//     <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
//       <h1 className="text-3xl font-bold mb-6">Edit User</h1>

//       <label className="block mb-2 font-semibold">Email</label>
//       <input
//         type="email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         className="border p-2 rounded w-full mb-4"
//       />

//       <label className="block mb-2 font-semibold">Name</label>
//       <input
//         type="text"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         className="border p-2 rounded w-full mb-6"
//       />

//       <div className="flex space-x-4">
//         <button
//           onClick={handleUpdate}
//           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//         >
//           Save Changes
//         </button>
//         <button
//           onClick={handleDelete}
//           className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
//         >
//           Delete User
//         </button>
//         <button
//           onClick={() => router.push("/users")}
//           className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//         >
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const workspace = searchParams.get("workspace");

  const id = params.id;
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    if (!workspace) return;
    fetch(`/api/users/${id}`, {
      headers: { "x-workspace": workspace },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          alert(data.error);
        } else {
          setEmail(data.email);
          setName(data.name || "");
        }
      });
  }, [id, workspace]);

  const handleUpdate = async () => {
    const res = await fetch(`/api/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-workspace": workspace || "",
      },
      body: JSON.stringify({ email, name }),
    });

    if (res.ok) {
      alert("User updated");
      router.push(`/users?workspace=${workspace}`);
    } else {
      alert("Failed to update user");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure?")) return;
    const res = await fetch(`/api/users/${id}`, {
      method: "DELETE",
      headers: { "x-workspace": workspace || "" },
    });

    if (res.ok) {
      router.push(`/users?workspace=${workspace}`);
    } else {
      alert("Failed to delete user");
    }
  };

  if (!workspace) return <p className="p-6">No workspace selected.</p>;

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Edit User – {workspace}</h1>

      <div className="bg-white p-4 rounded shadow">
        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded w-full mb-4"
        />

        <label className="block mb-2 font-semibold">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full mb-4"
        />

        <div className="flex gap-2">
          <button
            onClick={handleUpdate}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Update
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
