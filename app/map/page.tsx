"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";

type Result = {

  city: string;

  service: string;

  demand: string;

  opportunity: string;

  confidence: string;

  recommendation: string;

};

const cityPositions: Record<string, { top: string; left: string }> = {

  مسقط: { top: "40%", left: "73%" },

  السيب: { top: "42%", left: "70%" },

  بوشر: { top: "42%", left: "70%" },

  العامرات: { top: "42%", left: "70%" },

  صحار: { top: "35%", left: "60%" },

  نزوى: { top: "45%", left: "65%" },

  صور: { top: "47%", left: "79%" },

  صلالة: { top: "88%", left: "40%" },

  الدقم: { top: "70%", left: "67%" },

  البريمي: { top: "34%", left: "50%" },

};

export default function MapPage() {

  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {

    const saved = localStorage.getItem("analysisResult");

    if (saved) {

      setResult(JSON.parse(saved));

    }

  }, []);

  const markerPosition = result ? cityPositions[result.city] : null;

  const confidenceWidth = result

    ? `${parseInt(result.confidence.replace("%", ""), 10) || 0}%`

    : "0%";

  return (
<main className="min-h-screen bg-linear-to-b from-[#f7f3ff] via-white to-[#eef4ff] text-slate-900">
<Navbar />
<section className="relative overflow-hidden px-6 py-12 md:py-16">
<div className="absolute right-10 top-10 h-56 w-56 rounded-full bg-fuchsia-200/40 blur-3xl" />
<div className="absolute left-10 bottom-10 h-56 w-56 rounded-full bg-purple-200/40 blur-3xl" />
<div className="mx-auto max-w-7xl">
<div className="mb-10 text-right">
<span className="mb-4 inline-flex rounded-full border border-purple-200 bg-white/80 px-4 py-2 text-sm font-semibold text-purple-700 shadow-sm">

              الخريطة الذكية للفرص والخدمات
</span>
<h1 className="mb-4 text-4xl font-extrabold leading-tight md:text-6xl">

              شاهد التوصية
<span className="block bg-linear-to-r from-purple-700 to-fuchsia-500 bg-clip-text text-transparent">

                مباشرة على خريطة عمان
</span>
</h1>
<p className="max-w-3xl text-lg leading-8 text-slate-600">

              تعرض هذه الصفحة الولاية المقترحة من التحليل الذكي على خريطة عمان

              بطريقة واضحة وسريعة، مع إبراز المشروع الأنسب وقوة الفرصة.
</p>
</div>

          {!result ? (
<div className="rounded-4xl bg-white p-10 text-center shadow-xl">
<h2 className="mb-4 text-2xl font-bold">لا توجد نتائج بعد</h2>
<p className="text-slate-600">

                قومي أولًا بإجراء التحليل من صفحة التحليل الذكي، ثم ارجعي هنا

                لعرض النتيجة على الخريطة.
</p>
</div>

          ) : (
<div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
<div className="rounded-4xl border border-white/70 bg-white/80 p-6 shadow-2xl backdrop-blur-xl">
<div className="mb-4 flex items-center justify-between">
<div className="text-right">
<p className="text-sm font-semibold text-purple-600">

                      Smart Location View
</p>
<h2 className="mt-1 text-2xl font-bold">

                      تحديد الموقع المقترح
</h2>
</div>
<div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">

                    Marker Only
</div>
</div>
<div className="relative mx-auto h-155 max-w-130 overflow-hidden rounded-3xl border border-slate-200 bg-linear-to-b from-white to-slate-50">
<div className="absolute inset-0 bg-linear-to-br from-purple-100/40 via-transparent to-blue-100/40" />
<img

                    src="/oman-map.png"

                    alt="خريطة عمان"

                    className="absolute inset-0 h-full w-full object-contain p-6"

                  />

                  {markerPosition && (
<div

                      className="absolute -translate-x-1/2 -translate-y-1/2"

                      style={{

                        top: markerPosition.top,

                        left: markerPosition.left,

                      }}
>
<div className="relative flex flex-col items-center">
<div className="absolute h-20 w-20 animate-pulse rounded-full bg-fuchsia-500/20 blur-2xl" />
<div className="relative h-6 w-6 rounded-full border-4 border-white bg-fuchsia-500 shadow-lg" />
<div className="mt-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-900 shadow-lg">

                          {result.city}
</div>
</div>
</div>

                  )}
</div>
</div>
<div className="rounded-4xl bg-slate-950 p-8 text-white shadow-2xl">
<div className="mb-8 text-right">
<p className="text-sm font-semibold text-emerald-300">

                    AI Map Summary
</p>
<h2 className="mt-2 text-2xl font-bold">ملخص القرار</h2>
</div>
<div className="space-y-4">
<div className="rounded-3xl border border-white/10 bg-white/5 p-5">
<p className="text-sm text-slate-400">الولاية</p>
<p className="mt-2 text-xl font-bold">{result.city}</p>
</div>
<div className="rounded-3xl border border-white/10 bg-white/5 p-5">
<p className="text-sm text-slate-400">المشروع الأنسب</p>
<p className="mt-2 text-xl font-bold">{result.service}</p>
</div>
<div className="rounded-3xl border border-white/10 bg-white/5 p-5">
<p className="text-sm text-slate-400">قوة الطلب</p>
<p className="mt-2 text-xl font-bold">{result.demand}</p>
</div>
<div className="rounded-3xl border border-white/10 bg-white/5 p-5">
<p className="text-sm text-slate-400">قوة الفرصة</p>
<p className="mt-2 text-xl font-bold text-fuchsia-300">

                      {result.opportunity}
</p>
</div>
<div className="rounded-3xl border border-white/10 bg-white/5 p-5">
<p className="text-sm text-slate-400">نسبة الثقة</p>
<div className="mt-3 h-3 w-full rounded-full bg-white/10">
<div

                        className="h-3 rounded-full bg-linear-to-r from-purple-500 to-fuchsia-500"

                        style={{ width: confidenceWidth }}

                      />
</div>
<p className="mt-3 text-lg font-bold">{result.confidence}</p>
</div>
<div className="rounded-3xl bg-linear-to-r from-purple-600 to-fuchsia-500 p-6">
<p className="text-sm text-white/80">توصية الذكاء الاصطناعي</p>
<p className="mt-3 text-base font-bold leading-8">

                      {result.recommendation}
</p>
</div>
</div>
</div>
</div>

          )}
</div>
</section>
</main>

  );

}
 