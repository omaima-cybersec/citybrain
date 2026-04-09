"use client";
import { generatePDF } from "@/utils/generatePDF";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import {
 Chart as ChartJS,
 ArcElement,
 Tooltip,
 Legend,
 CategoryScale,
 LinearScale,
 BarElement,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
ChartJS.register(
 ArcElement,
 Tooltip,
 Legend,
 CategoryScale,
 LinearScale,
 BarElement
);
type Result = {
 city: string;
 service: string;
 demand: string;
 opportunity: string;
 confidence: string;
 recommendation: string;
};
export default function DashboardPage() {
 const [result, setResult] = useState<Result | null>(null);
 useEffect(() => {
   const saved = localStorage.getItem("analysisResult");
   if (saved) {
     const parsed = JSON.parse(saved);
     let recommendationText = "";
     if (parsed.demand === "مرتفع جدًا") {
       recommendationText =
         "يُنصح ببدء المشروع فورًا بسبب ارتفاع الطلب.";
     } else if (parsed.demand === "مرتفع") {
       recommendationText =
         "الفرصة جيدة ويمكن البدء بعد دراسة بسيطة للسوق.";
     } else {
       recommendationText =
         "يفضل إجراء دراسة سوق أعمق قبل البدء.";
     }
     setResult({
       ...parsed,
       recommendation: recommendationText,
     });
   }
 }, []);
 if (!result) {
   return (
<main className="min-h-screen bg-slate-50">
<Navbar />
<div className="flex h-[70vh] items-center justify-center">
<p className="text-lg text-slate-600">لا توجد بيانات تحليل بعد</p>
</div>
</main>
   );
 }
 const demandValue =
   result.demand === "مرتفع جدًا"
     ? 90
     : result.demand === "مرتفع"
     ? 75
     : 50;
 const opportunityValue =
   result.opportunity === "فرصة استثمار عالية" ? 85 : 60;
 const confidenceValue =
   parseInt(result.confidence.replace("%", ""), 10) || 70;
 const pieData = {
   labels: ["الطلب", "الفرصة", "الثقة"],
   datasets: [
     {
       data: [demandValue, opportunityValue, confidenceValue],
       backgroundColor: ["#a855f7", "#ec4899", "#6366f1"],
       borderWidth: 0,
     },
   ],
 };
 const barData = {
   labels: ["الطلب", "الفرصة", "الثقة"],
   datasets: [
     {
       label: "تحليل المؤشرات",
       data: [demandValue, opportunityValue, confidenceValue],
       backgroundColor: ["#a855f7", "#ec4899", "#6366f1"],
       borderRadius: 10,
     },
   ],
 };
 return (
<main className="min-h-screen bg-linear-to-br from-purple-50 to-blue-50">
<Navbar />
<section className="mx-auto max-w-7xl px-6 py-12">
<div className="mb-10 text-right">
<h1 className="text-4xl font-bold">لوحة التحليل الذكية 📊</h1>
<p className="mt-2 text-slate-600">
           عرض بصري لنتائج التحليل باستخدام الرسوم البيانية
</p>
</div>
<div id="report" className="rounded-3xl bg-white p-6">
<div className="grid gap-10 md:grid-cols-2">
<div className="rounded-3xl bg-white p-6 shadow-xl">
<h2 className="mb-4 text-right text-xl font-bold">
               توزيع المؤشرات
</h2>
<Pie data={pieData} />
</div>
<div className="rounded-3xl bg-white p-6 shadow-xl">
<h2 className="mb-4 text-right text-xl font-bold">
               مقارنة المؤشرات
</h2>
<Bar data={barData} />
</div>
</div><div

  id="pdf-report"

  style={{

    position: "absolute",

    left: "-9999px",

    top: 0,

    width: "800px",

    background: "#ffffff",

    color: "#111827",

    padding: "32px",

    fontFamily: "Arial, sans-serif",

    direction: "rtl",

    textAlign: "right",

  }}
>
<h1 style={{ fontSize: "28px", marginBottom: "8px" }}>CityBrain Report</h1>
<p style={{ color: "#6b7280", marginBottom: "24px" }}>

    Smart Investment Analysis Report
</p>
<div style={{ borderTop: "1px solid #e5e7eb", marginBottom: "24px" }} />
<h2 style={{ fontSize: "22px", marginBottom: "16px" }}>ملخص التحليل</h2>
<div style={{ marginBottom: "14px" }}>
<strong>الولاية:</strong> {result.city}
</div>
<div style={{ marginBottom: "14px" }}>
<strong>المشروع المقترح:</strong> {result.service}
</div>
<div style={{ marginBottom: "14px" }}>
<strong>قوة الطلب:</strong> {result.demand}
</div>
<div style={{ marginBottom: "14px" }}>
<strong>قوة الفرصة:</strong> {result.opportunity}
</div>
<div style={{ marginBottom: "14px" }}>
<strong>نسبة الثقة:</strong> {result.confidence}
</div>
<div

    style={{

      marginTop: "28px",

      padding: "16px",

      border: "1px solid #e5e7eb",

      borderRadius: "12px",

      background: "#f9fafb",

    }}
>
<p style={{ marginBottom: "8px", fontWeight: "bold" }}>

      توصية الذكاء الاصطناعي
</p>
<p style={{ lineHeight: "1.8" }}>{result.recommendation}</p>
</div>
</div>
 
<div className="mt-10 rounded-3xl bg-white p-8 text-right shadow-xl">
<h2 className="mb-6 text-2xl font-bold">ملخص التحليل</h2>
<div className="grid gap-6 md:grid-cols-3">
<div className="rounded-xl bg-purple-50 p-4">
<p className="text-sm text-slate-500">الولاية</p>
<p className="text-lg font-bold">{result.city}</p>
</div>
<div className="rounded-xl bg-pink-50 p-4">
<p className="text-sm text-slate-500">المشروع</p>
<p className="text-lg font-bold">{result.service}</p>
</div>
<div className="rounded-xl bg-indigo-50 p-4">
<p className="text-sm text-slate-500">نسبة الثقة</p>
<p className="text-lg font-bold">{result.confidence}</p>
</div>
</div>
<div className="mt-6 rounded-2xl bg-slate-50 p-5">
<p className="mb-2 text-sm text-slate-500">
               توصية الذكاء الاصطناعي
</p>
<p className="font-semibold leading-8">{result.recommendation}</p>
</div>
</div>
</div>
<div className="mt-8 flex justify-end">
<button
           onClick={generatePDF}
           className="rounded-xl bg-purple-600 px-6 py-3 text-white shadow-md transition hover:scale-105"
>
           تحميل التقرير PDF 📄
</button>
</div>
</section>
</main>
 );
}