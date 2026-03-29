"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import Image from "next/image";
import {
  Home,
  Building2,
  Map,
  Landmark,
  Factory,
  Trees,
} from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      router.push("/login");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const categories = [
    { name: "Farms", route: "farms", icon: Trees },
    { name: "Individual Homes", route: "homes", icon: Home },
    { name: "Apartments", route: "apartments", icon: Building2 },
    { name: "Villages", route: "villages", icon: Landmark },
    { name: "Plots", route: "plots", icon: Map },
    { name: "Commercial", route: "commercial", icon: Factory },
  ];

  const properties = [
    {
      title: "Luxury Villa",
      location: "Sarjapur",
      price: "₹2.5 Cr",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "2BHK Apartment",
      location: "Whitefield",
      price: "₹1.12 Cr",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Farm Land",
      location: "Kanakapura",
      price: "₹45 L",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pb-20">
      <div className="p-4">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">
            PropSure
          </h1>

          <Image
            src="/logo.png"
            alt="logo"
            width={40}
            height={40}
            className="rounded-full"
          />
        </div>

        {/* BANNER */}
        <div className="mt-4 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/banner.jpg"
            alt="banner"
            width={1200}
            height={300}
            className="w-full h-44 object-cover"
            priority
          />
        </div>

        {/* ANALYZE BUTTON */}
        <button
          onClick={() => router.push("/analyze")}
          className="mt-5 w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl shadow-md font-semibold"
        >
          + Analyze New Property
        </button>

        {/* CATEGORY SECTION */}
        <div className="mt-7">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            What are you looking for?
          </h2>

          <div className="grid grid-cols-2 gap-4">
            {categories.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() =>
                    router.push(`/listings/${item.route}`)
                  }
                  className="bg-white rounded-2xl p-4 shadow-md hover:shadow-xl transition duration-300 flex flex-col items-center justify-center gap-2 border border-gray-100 hover:border-blue-400"
                >
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Icon size={22} className="text-blue-600" />
                  </div>

                  <span className="text-sm font-medium text-gray-700 text-center">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* NEW PROPERTIES */}
        <div className="mt-7">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Check out new properties
          </h2>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {properties.map((prop, index) => (
              <div
                key={index}
                className="min-w-[260px] bg-white rounded-2xl shadow-md p-3 hover:shadow-lg transition"
              >
                <img
                  src={prop.image}
                  className="rounded-xl h-36 w-full object-cover"
                />

                <h3 className="mt-2 font-semibold text-gray-800">
                  {prop.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {prop.location}
                </p>

                <p className="text-blue-600 font-bold mt-1">
                  {prop.price}
                </p>

                <button
                  onClick={() => router.push("/analyze")}
                  className="mt-3 w-full bg-blue-50 text-blue-600 py-2 rounded-lg text-sm font-medium"
                >
                  Analyze Property
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      <BottomNav />
    </div>
  );
}