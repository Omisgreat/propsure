import ListingsClient from "./ListingsClient";

// 🔥 REQUIRED for static export (APK build)
export async function generateStaticParams() {
  return [
    { category: "farms" },
    { category: "homes" },
    { category: "apartments" },
    { category: "plots" },
    { category: "villages" },
    { category: "commercial" },
  ];
}

// 🔥 Server Component wrapper
export default function Page() {
  return <ListingsClient />;
}