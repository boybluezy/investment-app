"use client";
import { Line } from "react-chartjs-2";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [investments, setInvestments] = useState([]);

  useEffect(() => {
    fetch("/api/investments")
      .then(res => res.json())
      .then(setInvestments);
  }, []);

  const data = {
    labels: investments.map(i => i.asset),
    datasets: [
      {
        label: "Investment Amount",
        data: investments.map(i => i.amount)
      }
    ]
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl">Dashboard</h1>
      <div className="mt-10 max-w-xl">
        <Line data={data} />
      </div>
    </div>
  );
}