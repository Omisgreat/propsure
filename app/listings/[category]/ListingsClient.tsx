"use client";

import { useParams } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import { useEffect, useState } from "react";

export default function ListingsClient() {
  const params = useParams();
  const category = params?.category as string;

  const [properties, setProperties] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const filtered = data.filter(
            (item: any) => item.category === category
          );
          setProperties(filtered);
        } else {
          setProperties([]);
        }
      })
      .catch(() => setProperties([]));
  }, [category]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">

      <h1 className="text-xl font-bold text-blue-600 capitalize">
        {category} Listings
      </h1>

      <div className="mt-4 grid gap-4">

        {properties.length > 0 ? (
          properties.map((item, index) => (
            <div key={index} className="bg-white p-3 rounded shadow">

              {item.image && (
                <img
                  src={item.image}
                  className="h-40 w-full object-cover rounded"
                />
              )}

              <h2 className="mt-2 font-semibold">{item.title}</h2>
              <p>{item.location}</p>
              <p className="text-blue-600 font-bold">{item.price}</p>

              <p className="text-sm mt-1">
                Trust Score: {item.score || 0}%
              </p>

            </div>
          ))
        ) : (
          <p>No properties yet</p>
        )}

      </div>

      <BottomNav />
    </div>
  );
}