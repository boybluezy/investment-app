// app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { Investment } from "@/models/Investment";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DashboardPage() {
  const [investments, setInvestments] = useState<Investment[]>([]);

  useEffect(() => {
    async function fetchInvestments() {
      const res = await fetch("/api/investments");
      const data: Investment[] = await res.json();
      setInvestments(data);
    }
    fetchInvestments();
  }, []);

  const data = {
    labels: investments.map((i) => i.asset),
    datasets: [
      {
        label: "Investment Amount",
        data: investments.map((i) => i.amount),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      title: { display: true, text: "Your Investments" },
    },
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="max-w-4xl">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}