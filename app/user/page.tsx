"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
type User = {
  userId: number;
  role: string;
};

export default function UserPage() {
   const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

   useEffect(() => {
    const getUser = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/users/me",
          {
            credentials: "include",
          }
        );

        if (!response.ok) {
          router.push("/");
          return;
        }

        const data = await response.json();

        setUser(data.user);
      } catch (error) {
        router.push("/");
      }
    };

    getUser();
  }, [router]);

  if (!user) {
    return <p className="p-6">Loading...</p>;
  }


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
          User Dashboard
        </h1>
         <p className="mt-4">
          User ID: {user.userId}
        </p>

        <p>
          Role: {user.role}
        </p>

        <p className="mt-2 text-gray-600">
          Welcome to the user page.
        </p>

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