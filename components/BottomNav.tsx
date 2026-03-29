"use client";

import { useRouter } from "next/navigation";
import { Home, Search, PlusCircle, User } from "lucide-react";

export default function BottomNav() {
  const router = useRouter();

  return (
    <div className="fixed bottom-0 w-full bg-white border-t flex justify-around py-2">

      <button onClick={() => router.push("/home")}>
        <Home size={22} />
      </button>

      <button onClick={() => router.push("/analyze")}>
        <Search size={22} />
      </button>

      <button onClick={() => router.push("/add-property")}>
        <PlusCircle size={26} className="text-blue-600" />
      </button>

      <button onClick={() => router.push("/profile")}>
        <User size={22} />
      </button>

    </div>
  );
}