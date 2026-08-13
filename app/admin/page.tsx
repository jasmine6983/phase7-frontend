"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
type User = {
  userId: number;
  role: string;
};

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const response = await fetch(
        "http://localhost:5000/api/users/me",
        {
          credentials: "include",
        }
      );

      const data = await response.json();

      setUser(data.user);
    };

    getUser();
  }, []);

  const handleLogout = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/logout",
        {
          method: "POST",
          credentials: "include",
        }
      );

      const result = await response.json();
       console.log(result);
      if (!response.ok) {
        toast.error(result.message || "Logout failed");
        return;
      }

      toast.success("Logged out successfully");

      router.push("/");
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="rounded-lg border p-8 shadow">
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Welcome to the admin page.
        </p>
         {user && (
        <>
          <p>User ID: {user.userId}</p>
          <p>Role: {user.role}</p>
        </>
      )}

        <button
          onClick={handleLogout}
          className="mt-6 rounded bg-red-600 px-4 py-2 text-white"
        >
          Logout
        </button>
      </div>
    </main>
  );
}