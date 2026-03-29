"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import Image from "next/image";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      router.push("/login");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">

      <div className="p-4 text-center">

        <h1 className="text-xl font-bold text-blue-600 mb-4">
          Profile
        </h1>

        {/* Logo */}
        <div className="flex justify-center mb-4">
          <Image src="/logo.png" alt="PropSure" width={70} height={70} />
        </div>

        {/* User Info */}
        {user && (
          <div className="bg-white p-4 rounded-lg shadow mb-4">
            <p className="font-semibold">{user.name || "User"}</p>
            <p className="text-gray-500 text-sm">{user.email}</p>
          </div>
        )}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white py-3 rounded-lg"
        >
          Sign Out
        </button>

      </div>

      <BottomNav />

    </div>
  );
}