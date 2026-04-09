"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";

import {

  Chart as ChartJS,

  CategoryScale,

  LinearScale,

  BarElement,

  Tooltip,

  Legend,

} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function ComparePage() {

  const [city1, setCity1] = useState("");

  const [city2, setCity2] = useState("");

  const getAnalysis = (city: string) => {

    if (city === "السيب") {

      return { demand: 90, opportunity: 85, confidence: 80 };

    } else if (city === "صحار") {

      return { demand: 70, opportunity: 60, confidence: 75 };

    } else if (city === "نزوى") {

      return { demand: 60, opportunity: 65, confidence: 70 };

    } else {

      return { demand: 50, opportunity: 50, confidence: 60 };

    }

  };

  const data1 = getAnalysis(city1);

  const data2 = getAnalysis(city2);

  const chartData = {

    labels: ["الطلب", "الفرصة", "الثقة"],

    datasets: [

      {

        label: city1,

        data: [data1.demand, data1.opportunity, data1.confidence],

        backgroundColor: "#7c3aed",

      },

      {

        label: city2,

        data: [data2.demand, data2.opportunity, data2.confidence],

        backgroundColor: "#ec4899",

      },

    ],

  };

  return (
<main className="min-h-screen bg-[#f8fafc]">
<Navbar />
<section className="max-w-6xl mx-auto px-6 py-12">
<h1 className="text-3xl font-bold text-right mb-8">

          مقارنة بين ولايتين
</h1>
<div className="grid md:grid-cols-2 gap-6 mb-10">
<select

            className="p-3 rounded-xl border"

            onChange={(e) => setCity1(e.target.value)}
>
<option>اختر الولاية الأولى</option>
<option>السيب</option>
<option>صحار</option>
<option>نزوى</option>
</select>
<select

            className="p-3 rounded-xl border"

            onChange={(e) => setCity2(e.target.value)}
>
<option>اختر الولاية الثانية</option>
<option>السيب</option>
<option>صحار</option>
<option>نزوى</option>
</select>
</div>
<div className="bg-white p-6 rounded-3xl shadow-xl">
<Bar data={chartData} />
</div>
</section>
</main>

  );

}
 