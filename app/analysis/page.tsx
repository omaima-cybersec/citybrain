"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";

import { runSmartAnalysis } from "@/utils/analysisEngine";

import type { AnalysisResult } from "@/utils/analysisEngine";

export default function AnalysisPage() {

  const [city, setCity] = useState("السيب");

  const [service, setService] = useState("صيدلية");

  const [result, setResult] = useState<AnalysisResult | null>(null);

  const [loadingAI, setLoadingAI] = useState(false);

  const [resultSource, setResultSource] = useState<string | null>(null);

  const getAIRecommendation = async (data: AnalysisResult) => {

    const cacheKey = `ai_v3_${data.city}_${data.service}`;

    const cachedRecommendation = localStorage.getItem(cacheKey);

    if (cachedRecommendation) {

      return {

        recommendation: cachedRecommendation,

        source: "cache",

      };

    }

    try {

      const response = await fetch("/api/ai", {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify({

          city: data.city,

          service: data.service,

          demand: data.demand,

          opportunity: data.opportunity,

          reasons: data.reasons,

        }),

      });

      const text = await response.text();

      if (!response.ok || !text) {

        return {

          recommendation: data.recommendation,

          source: "fallback",

        };

      }

      let parsed: { recommendation?: string; source?: string } | null = null;

      try {

        parsed = JSON.parse(text);

      } catch {

        return {

          recommendation: data.recommendation,

          source: "fallback",

        };

      }

      const recommendation = parsed?.recommendation || data.recommendation;

      const source = parsed?.source || "fallback";

      if (recommendation) {

        localStorage.setItem(cacheKey, recommendation);

      }

      return {

        recommendation,

        source,

      };

    } catch (error) {

      console.error("AI ERROR:", error);

      return {

        recommendation: data.recommendation,

        source: "fallback",

      };

    }

  };

  const analyze = async () => {

    let data: AnalysisResult = runSmartAnalysis(city, service);

    setLoadingAI(true);

    const aiResult = await getAIRecommendation(data);

    data = {

      ...data,

      recommendation: aiResult.recommendation || data.recommendation,

    };

    setLoadingAI(false);

    setResult(data);

    setResultSource(aiResult.source);

    localStorage.setItem("analysisResult", JSON.stringify(data));

  };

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

              التحليل الذكي للفرص والخدمات
</span>
<h1 className="mb-4 text-4xl font-extrabold leading-tight md:text-6xl">

              حلّل المدينة
<span className="block bg-linear-to-r from-purple-700 to-fuchsia-500 bg-clip-text text-transparent">

                واكتشف أفضل فرصة
</span>
</h1>
<p className="max-w-3xl text-lg leading-8 text-slate-600">

              اختر الولاية ونوع الخدمة، ودع النظام يقدّم لك قراءة ذكية

              لمستوى الطلب، وقوة الفرصة الاستثمارية، والتوصية المناسبة.
</p>
</div>
<div className="grid gap-8 lg:grid-cols-2">
<div className="rounded-4xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur-xl">
<div className="mb-8 flex items-center justify-between">
<div className="text-right">
<p className="text-sm font-semibold text-purple-600">

                    Smart Analysis Engine
</p>
<h2 className="mt-2 text-2xl font-bold">إعداد التحليل</h2>
</div>
<div className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">

                  AI Ready
</div>
</div>
<div className="grid gap-6">
<div>
<label className="mb-2 block text-sm font-bold text-slate-700">

                    اختر الولاية
</label>
<select

                    value={city}

                    onChange={(e) => setCity(e.target.value)}

                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-slate-800 outline-none transition focus:border-purple-500"
>
<option>السيب</option>
<option>بوشر</option>
<option>العامرات</option>
<option>مسقط</option>
<option>مطرح</option>
<option>صحار</option>
<option>بركاء</option>
<option>الرستاق</option>
<option>نزوى</option>
<option>سمائل</option>
<option>صور</option>
<option>صلالة</option>
<option>البريمي</option>
<option>عبري</option>
<option>إبراء</option>
<option>بدية</option>
<option>الدقم</option>
<option>خصب</option>
</select>
</div>
<div>
<label className="mb-2 block text-sm font-bold text-slate-700">

                    نوع الخدمة أو المشروع
</label>
<select

                    value={service}

                    onChange={(e) => setService(e.target.value)}

                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-slate-800 outline-none transition focus:border-purple-500"
>
<option>مستشفى</option>
<option>مركز صحي</option>
<option>مدرسة</option>
<option>حضانة أطفال</option>
<option>صيدلية</option>
<option>سوبرماركت</option>
<option>مطعم</option>
<option>مقهى</option>
<option>مغسلة ملابس</option>
<option>محطة وقود</option>
<option>نادي رياضي</option>
</select>
</div>
<div className="grid grid-cols-3 gap-4">
<div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center">
<p className="text-2xl font-extrabold">24</p>
<p className="mt-1 text-xs text-slate-500">بيانات مرتبطة</p>
</div>
<div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center">
<p className="text-2xl font-extrabold">11</p>
<p className="mt-1 text-xs text-slate-500">مؤشر محلي</p>
</div>
<div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center">
<p className="text-2xl font-extrabold">AI</p>
<p className="mt-1 text-xs text-slate-500">محرك التحليل</p>
</div>
</div>
<button

                  onClick={analyze}

                  disabled={loadingAI}

                  className="rounded-2xl bg-linear-to-r from-purple-600 to-fuchsia-500 px-6 py-4 text-base font-bold text-white shadow-lg transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
>

                  {loadingAI

                    ? "جاري التحليل بالذكاء الاصطناعي..."

                    : "ابدأ التحليل الآن"}
</button>
</div>
</div>
<div className="rounded-4xl bg-slate-950 p-8 text-white shadow-2xl">
<div className="mb-8 flex items-center justify-between">
<div className="text-right">
<p className="text-sm font-semibold text-emerald-300">

                    Live AI Result
</p>
<h2 className="mt-2 text-2xl font-bold">لوحة النتائج الذكية</h2>
</div>
<div className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">

                  مباشر
</div>
</div>

              {!result ? (
<div className="flex min-h-105 flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-center">
<div className="mb-4 rounded-3xl bg-white/10 px-5 py-3 text-sm text-slate-300">

                    بانتظار تشغيل التحليل
</div>
<h3 className="mb-3 text-2xl font-bold">لا توجد نتائج بعد</h3>
<p className="max-w-md leading-8 text-slate-400">

                    اختر الولاية ونوع الخدمة، ثم اضغط على زر التحليل لعرض

                    التوصية الذكية ومؤشرات الفرصة.
</p>
</div>

              ) : (
<div className="space-y-4">
<div className="grid gap-4 sm:grid-cols-2">
<div className="rounded-3xl border border-white/10 bg-white/5 p-5">
<p className="text-sm text-slate-400">الولاية</p>
<p className="mt-2 text-xl font-bold">{result.city}</p>
</div>
<div className="rounded-3xl border border-white/10 bg-white/5 p-5">
<p className="text-sm text-slate-400">الخدمة</p>
<p className="mt-2 text-xl font-bold">{result.service}</p>
</div>
<div className="rounded-3xl border border-white/10 bg-white/5 p-5">
<p className="text-sm text-slate-400">مستوى الطلب</p>
<p className="mt-2 text-xl font-bold">{result.demand}</p>
</div>
<div className="rounded-3xl border border-white/10 bg-white/5 p-5">
<p className="text-sm text-slate-400">مستوى الفرصة</p>
<p className="mt-2 text-xl font-bold">{result.opportunity}</p>
</div>
<div className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:col-span-2">
<p className="text-sm text-slate-400">نسبة الثقة</p>
<div className="mt-3 h-3 w-full rounded-full bg-white/10">
<div

                          className="h-3 rounded-full bg-linear-to-r from-purple-500 to-fuchsia-500"

                          style={{ width: confidenceWidth }}

                        />
</div>
<p className="mt-3 text-lg font-bold">{result.confidence}</p>
</div>
</div>
<div className="rounded-3xl bg-linear-to-r from-purple-600 to-fuchsia-500 p-6">
<p className="text-sm text-white/80">توصية الذكاء الاصطناعي</p>
<p className="mt-1 text-xs text-white/70">

                      {resultSource === "AI"

                        ? "المصدر: Gemini AI"

                        : resultSource === "cache"

                        ? "المصدر: نتيجة محفوظة"

                        : "المصدر: تحليل محلي ذكي"}
</p>
<p className="mt-3 text-lg font-bold leading-8">

                      {result.recommendation}
</p>
</div>
</div>

              )}
</div>
</div>
</div>
</section>
</main>

  );

}
 