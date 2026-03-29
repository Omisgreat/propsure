"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";

export default function AddPropertyPage() {
  const [form, setForm] = useState<any>({});
  const [image, setImage] = useState<any>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  // Convert image to base64 + preview
  const handleImage = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result); // base64 for upload
      setPreview(URL.createObjectURL(file)); // preview
    };

    reader.readAsDataURL(file);
  };

  // Calculate trust score
  const calculateScore = () => {
    let total = 0;
    let count = 0;

    Object.values(form).forEach((val: any) => {
      if (val === "yes") total++;
      if (val === "yes" || val === "no") count++;
    });

    const result = count ? Math.round((total / count) * 100) : 0;
    setScore(result);
  };

  // Save property
  const saveProperty = async () => {
    if (!image) {
      alert("Please upload image");
      return;
    }

    setLoading(true);

    try {
      // 🔥 Upload to Cloudinary
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image }),
      });

      const uploadData = await uploadRes.json();

      if (!uploadData.url) {
        alert("Image upload failed ❌");
        setLoading(false);
        return;
      }

      // 🔥 Save to MongoDB
      const res = await fetch("/api/properties", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          image: uploadData.url,
          score,
          category: form.type?.toLowerCase(),
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Property saved successfully ✅");
        setForm({});
        setImage(null);
        setPreview(null);
        setScore(null);
      } else {
        alert("Error saving property ❌");
      }
    } catch (err) {
      alert("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">

      {/* HEADER */}
      <h1 className="text-2xl font-bold text-blue-600">
        Add Property
      </h1>

      {/* PROPERTY DETAILS */}
      <div className="mt-4 bg-white p-4 rounded-xl shadow">

        <input
          placeholder="Property Title"
          className="w-full border p-3 mb-3 rounded"
          onChange={(e) => handleChange("title", e.target.value)}
        />

        <input
          placeholder="Location"
          className="w-full border p-3 mb-3 rounded"
          onChange={(e) => handleChange("location", e.target.value)}
        />

        <input
          placeholder="Price (e.g. ₹1.2Cr)"
          className="w-full border p-3 mb-3 rounded"
          onChange={(e) => handleChange("price", e.target.value)}
        />

        <select
          className="w-full border p-3 mb-3 rounded"
          onChange={(e) => handleChange("type", e.target.value)}
        >
          <option>Select Category</option>
          <option value="farms">Farms</option>
          <option value="homes">Individual Homes</option>
          <option value="apartments">Apartments</option>
          <option value="plots">Plots</option>
          <option value="villages">Villages</option>
          <option value="commercial">Commercial</option>
        </select>

        <input
          type="file"
          accept="image/*"
          className="w-full border p-3 mb-3 rounded"
          onChange={handleImage}
        />

        {preview && (
          <img
            src={preview}
            className="h-48 w-full object-cover rounded"
          />
        )}
      </div>

      {/* VERIFICATION */}
      <div className="mt-4 bg-white p-4 rounded-xl shadow">

        <h2 className="font-semibold mb-3 text-lg">
          Legal Verification Checklist
        </h2>

        {[
          "Khata",
          "OC",
          "EC",
          "RERA",
          "Title Deed",
          "Property Tax",
          "Encumbrance",
          "Bank Approved",
        ].map((item) => (
          <div key={item} className="flex justify-between mb-2">
            <span>{item}</span>

            <select
              className="border p-1 rounded"
              onChange={(e) => handleChange(item, e.target.value)}
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        ))}

        <button
          onClick={calculateScore}
          className="mt-3 w-full bg-green-600 text-white py-2 rounded"
        >
          Calculate Trust Score
        </button>
      </div>

      {/* RESULT */}
      {score !== null && (
        <div className="mt-4 bg-white p-4 rounded-xl shadow text-center">

          <h2 className="text-lg font-semibold">Trust Score</h2>

          <div className="text-4xl font-bold text-blue-600">
            {score}%
          </div>

          <button
            onClick={saveProperty}
            disabled={loading}
            className="mt-3 w-full bg-blue-600 text-white py-3 rounded"
          >
            {loading ? "Saving..." : "Save Property"}
          </button>
        </div>
      )}

      <BottomNav />
    </div>
  );
}