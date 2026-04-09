import Link from "next/link";

import Navbar from "@/components/Navbar";

export default function Home() {

  return (
<main className="relative min-h-screen overflow-hidden bg-linear-to-b from-[#f6f1ff] via-white to-[#edf4ff] text-slate-900">
<Navbar />
<div className="pointer-events-none absolute inset-0 city-bg-grid opacity-60" />
<div className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full bg-fuchsia-300/30 blur-3xl blob-one" />
<div className="pointer-events-none absolute -left-15 top-40 h-80 w-80 rounded-full bg-purple-300/25 blur-3xl blob-two" />
<div className="pointer-events-none absolute -bottom-15 right-[20%] h-72 w-72 rounded-full bg-sky-200/30 blur-3xl blob-three" />
<section className="relative overflow-hidden px-6 py-16 md:py-24">
<div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
<div className="text-right">
<span className="mb-6 inline-flex items-center rounded-full border border-purple-200 bg-white/75 px-4 py-2 text-sm font-semibold text-purple-700 shadow-sm backdrop-blur">

              منصة ذكاء اصطناعي لتحليل المدن
</span>
<h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">

              العقل الذكي
<span className="block bg-linear-to-r from-purple-700 to-fuchsia-500 bg-clip-text text-transparent">

                الذي يفهم المدن
</span>
</h1>
<p className="mb-8 max-w-2xl text-lg leading-8 text-slate-600">

              منصة ذكية تحلل بيانات المدن لاكتشاف نقص الخدمات والفرص

              الاستثمارية، وتعرض النتائج بطريقة تفاعلية تساعد على اتخاذ القرار

              بسرعة ووضوح.
</p>
<div className="flex flex-wrap justify-start gap-4 md:justify-start">
<Link href="/map">
<button className="rounded-2xl bg-linear-to-r from-purple-600 to-fuchsia-500 px-6 py-3.5 font-bold text-white shadow-lg transition hover:scale-[1.02]">

                  استكشف الخريطة
</button>
</Link>
<Link href="/analysis">
<button className="rounded-2xl border border-slate-300 bg-white/80 px-6 py-3.5 font-semibold text-slate-800 backdrop-blur transition hover:bg-white">

                  جرّب التحليل الذكي
</button>
</Link>
</div>
<div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
<div className="rounded-3xl border border-white/60 bg-white/70 p-4 text-center shadow-sm backdrop-blur">
<p className="text-2xl font-extrabold">11</p>
<p className="mt-1 text-sm text-slate-500">ولاية محللة</p>
</div>
<div className="rounded-3xl border border-white/60 bg-white/70 p-4 text-center shadow-sm backdrop-blur">
<p className="text-2xl font-extrabold">38</p>
<p className="mt-1 text-sm text-slate-500">فرصة مكتشفة</p>
</div>
<div className="rounded-3xl border border-white/60 bg-white/70 p-4 text-center shadow-sm backdrop-blur">
<p className="text-2xl font-extrabold">24</p>
<p className="mt-1 text-sm text-slate-500">منطقة نقص خدمات</p>
</div>
</div>
</div>
<div className="relative">
<div className="rounded-4xl border border-white/70 bg-white/75 p-6 shadow-2xl backdrop-blur-xl">
<div className="min-h-105 rounded-3xl bg-slate-950 p-6 text-white">
<div className="mb-6 flex items-center justify-between">
<span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">

                    Live Analysis
</span>
<h2 className="text-xl font-bold">Urban Intelligence Panel</h2>
</div>
<div className="grid grid-cols-2 gap-4">
<div className="rounded-2xl border border-white/10 bg-white/5 p-4">
<p className="text-sm text-slate-400">أعلى فرصة</p>
<p className="mt-2 text-lg font-bold">صيدلية - السيب</p>
</div>
<div className="rounded-2xl border border-white/10 bg-white/5 p-4">
<p className="text-sm text-slate-400">الطلب</p>
<p className="mt-2 text-lg font-bold">مرتفع جدًا</p>
</div>
<div className="rounded-2xl border border-white/10 bg-white/5 p-4">
<p className="text-sm text-slate-400">الثقة</p>
<p className="mt-2 text-lg font-bold">87%</p>
</div>
<div className="rounded-2xl border border-white/10 bg-white/5 p-4">
<p className="text-sm text-slate-400">نوع البيانات</p>
<p className="mt-2 text-lg font-bold">سكانية + خدمات</p>
</div>
</div>
<div className="mt-8 rounded-3xl bg-linear-to-r from-purple-600 to-fuchsia-500 p-5 shadow-lg">
<p className="text-sm text-white/80">اقتراح الذكاء الاصطناعي</p>
<p className="mt-3 text-lg font-bold leading-8">

                    المنطقة تحتاج خدمة صحية سريعة مع فرصة استثمار عالية.
</p>
</div>
</div>
</div>
</div>
</div>
</section>
</main>

  );

}
 