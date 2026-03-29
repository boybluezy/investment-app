"use client";

import { useEffect, useState } from "react";
import { Investment } from "@/models/Investment"; // Make sure this exists

export default function DashboardPage() {
  // ✅ Explicitly type the investments state
  const [investments, setInvestments] = useState<Investment[]>([]);

  useEffect(() => {
    async function fetchInvestments() {
      const res = await fetch("/api/investments");
      const data: Investment[] = await res.json(); // Ensure API returns Investment[]
      setInvestments(data);
    }
    fetchInvestments();
  }, []);

  const data = {
    labels: investments.map((i) => i.asset), // ✅ TypeScript now knows `i` is Investment
    datasets: [
      {
        label: "Investment Amount",
        data: investments.map((i) => i.amount),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  return (
    <div>
      <h1>Dashboard</h1>
      {/* Render your chart here */}
      {/* For example, using react-chartjs-2 */}
    </div>
  );
}