"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import Image from "next/image";

export default function AnalyzePage() {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    budget: "",
    location: "",
    type: "",
    loan: "",
    purpose: "",
    urgency: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">

      {/* 🔷 HERO SECTION */}
      <div className="relative h-40 w-full">
        <Image
          src="/banner.jpg"
          alt="analyze"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-xl font-bold">
            Smart Property Analysis
          </h1>
        </div>
      </div>

      <div className="p-4">

        {/* 🔷 STEP INDICATOR */}
        <div className="flex justify-between mb-4 text-sm">
          <span className={step === 1 ? "text-blue-600 font-bold" : ""}>1. Details</span>
          <span className={step === 2 ? "text-blue-600 font-bold" : ""}>2. Verify</span>
          <span className={step === 3 ? "text-blue-600 font-bold" : ""}>3. Result</span>
        </div>

        {/* ✅ STEP 1 */}
        {step === 1 && (
          <div className="bg-white p-4 rounded-2xl shadow-md">

            <h2 className="font-semibold mb-4 text-gray-800">
              Tell us what you’re looking for
            </h2>

            <input
              placeholder="Budget (₹50L - ₹1Cr)"
              className="w-full border p-3 mb-3 rounded-lg"
              onChange={(e) => handleChange("budget", e.target.value)}
            />

            <input
              placeholder="Preferred Location"
              className="w-full border p-3 mb-3 rounded-lg"
              onChange={(e) => handleChange("location", e.target.value)}
            />

            <select
              className="w-full border p-3 mb-3 rounded-lg"
              onChange={(e) => handleChange("type", e.target.value)}
            >
              <option>Select Property Type</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Plot</option>
              <option>Farm Land</option>
            </select>

            {/* NEW FIELDS */}
            <select
              className="w-full border p-3 mb-3 rounded-lg"
              onChange={(e) => handleChange("loan", e.target.value)}
            >
              <option>Need Home Loan?</option>
              <option>Yes</option>
              <option>No</option>
            </select>

            <select
              className="w-full border p-3 mb-3 rounded-lg"
              onChange={(e) => handleChange("purpose", e.target.value)}
            >
              <option>Purpose</option>
              <option>Investment</option>
              <option>Self Use</option>
            </select>

            <select
              className="w-full border p-4 rounded-lg mb-4"
              onChange={(e) => handleChange("urgency", e.target.value)}
            >
              <option>Buying Timeline</option>
              <option>Immediately</option>
              <option>Within 3 months</option>
              <option>Just Exploring</option>
            </select>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold"
            >
              Continue →
            </button>
          </div>
        )}

        {/* ✅ STEP 2 (VISUAL + EDUCATION) */}
        {step === 2 && (
          <div className="bg-white p-4 rounded-2xl shadow-md">

            <h2 className="font-semibold mb-4 text-gray-800">
              Important things to verify before buying
            </h2>

            <div className="grid gap-3 text-sm">

              {[
                "Khata Certificate",
                "Occupancy Certificate (OC)",
                "Encumbrance Certificate (EC)",
                "RERA Approval",
                "Clear Title Deed",
                "Approved Building Plan",
                "Property Tax Paid",
                "Bank Loan Approved Property",
                "Water & Electricity",
                "Road Access",
                "Builder Reputation",
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-blue-50 p-3 rounded-lg flex items-center gap-2"
                >
                  <span className="text-green-600">✔</span>
                  {item}
                </div>
              ))}
            </div>

            <button
              onClick={() => setStep(3)}
              className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl"
            >
              Continue →
            </button>
          </div>
        )}

        {/* ✅ STEP 3 */}
        {step === 3 && (
          <div className="bg-white p-5 rounded-2xl shadow-md text-center">

            <h2 className="font-semibold text-lg mb-2">
              We’re ready to help you find the best property
            </h2>

            <p className="text-gray-600 text-sm mb-4">
              Based on your preferences, we will filter safe and verified properties.
            </p>

            <button className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold">
              🔍 Find Properties for Me
            </button>
          </div>
        )}

      </div>

      <BottomNav />
    </div>
  );
}