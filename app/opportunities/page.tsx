"use client";
import Navbar from "@/components/Navbar";
import Link from "next/link";
export default function OpportunitiesPage() {
 return (
<main className="min-h-screen bg-linear-to-b from-[#f7f3ff] via-white to-[#eef4ff] text-slate-900">
<Navbar />
<section className="px-6 py-12 md:py-16">
<div className="mx-auto max-w-7xl">
<div className="mb-12 text-right">
<span className="mb-4 inline-flex rounded-full border border-purple-200 bg-white/80 px-4 py-2 text-sm font-semibold text-purple-700 shadow-sm">
             منصة الفرص الذكية
</span>
<h1 className="mb-4 text-4xl font-extrabold md:text-6xl">
             أفضل الفرص في عمان
</h1>
<p className="max-w-3xl text-lg text-slate-600">
             يعرض النظام أفضل الفرص الاستثمارية والخدمية بناءً على تحليل
             الطلب السكاني، التوسع العمراني، والخدمات الحالية في كل ولاية.
</p>
</div>
         {/* الصف الأول */}
<div className="grid gap-6 md:grid-cols-2">
           {/* أفضل الفرص */}
<div className="rounded-3xl bg-white p-6 shadow-xl">
<h2 className="mb-4 text-xl font-bold">أفضل الفرص حاليًا</h2>
<div className="space-y-3">
<div className="flex justify-between rounded-2xl bg-slate-50 p-4">
<span>السيب</span>
<span>صيدلية</span>
<span className="font-bold text-purple-600">طلب مرتفع</span>
</div>
<div className="flex justify-between rounded-2xl bg-slate-50 p-4">
<span>العامرات</span>
<span>مدرسة</span>
<span className="font-bold text-purple-600">طلب مرتفع</span>
</div>
<div className="flex justify-between rounded-2xl bg-slate-50 p-4">
<span>صحار</span>
<span>مطعم</span>
<span className="font-bold text-purple-600">فرصة جيدة</span>
</div>
<div className="flex justify-between rounded-2xl bg-slate-50 p-4">
<span>نزوى</span>
<span>مقهى</span>
<span className="font-bold text-purple-600">فرصة جيدة</span>
</div>
<div className="flex justify-between rounded-2xl bg-slate-50 p-4">
<span>الدقم</span>
<span>سوبرماركت</span>
<span className="font-bold text-purple-600">طلب مرتفع</span>
</div>
</div>
</div>
           {/* أعلى المدن طلبًا */}
<div className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl">
<h2 className="mb-4 text-xl font-bold">أعلى المدن طلبًا</h2>
<div className="space-y-4">
<div>
<p>السيب</p>
<div className="h-2 w-full rounded bg-white/20">
<div className="h-2 w-[90%] rounded bg-purple-500" />
</div>
</div>
<div>
<p>العامرات</p>
<div className="h-2 w-full rounded bg-white/20">
<div className="h-2 w-[85%] rounded bg-purple-500" />
</div>
</div>
<div>
<p>صحار</p>
<div className="h-2 w-full rounded bg-white/20">
<div className="h-2 w-[80%] rounded bg-purple-500" />
</div>
</div>
<div>
<p>الدقم</p>
<div className="h-2 w-full rounded bg-white/20">
<div className="h-2 w-[75%] rounded bg-purple-500" />
</div>
</div>
<div>
<p>نزوى</p>
<div className="h-2 w-full rounded bg-white/20">
<div className="h-2 w-[65%] rounded bg-purple-500" />
</div>
</div>
</div>
</div>
</div>
         {/* الصف الثاني */}
<div className="mt-6 grid gap-6 md:grid-cols-2">
           {/* القطاعات */}
<div className="rounded-3xl bg-white p-6 shadow-xl">
<h2 className="mb-4 text-xl font-bold">القطاعات الأكثر طلبًا</h2>
<div className="grid grid-cols-2 gap-4">
<div className="rounded-2xl bg-slate-100 p-4 text-center font-bold">
                 القطاع الصحي
</div>
<div className="rounded-2xl bg-slate-100 p-4 text-center font-bold">
                 القطاع التعليمي
</div>
<div className="rounded-2xl bg-slate-100 p-4 text-center font-bold">
                 المطاعم والمقاهي
</div>
<div className="rounded-2xl bg-slate-100 p-4 text-center font-bold">
                 الخدمات اليومية
</div>
</div>
</div>
           {/* زر التحليل */}
<div className="flex items-center justify-center rounded-3xl bg-linear-to-r from-purple-600 to-fuchsia-500 p-10 text-center text-white shadow-xl">
<div>
<h2 className="mb-4 text-2xl font-bold">
                 حلّل فرصتك الآن باستخدام الذكاء الاصطناعي
</h2>
<Link href="/analysis">
<button className="rounded-2xl bg-white px-6 py-3 font-bold text-purple-700 shadow-lg">
                   ابدأ التحليل
</button>
</Link>
</div>
</div>
</div>
</div>
</section>
</main>
 );
}