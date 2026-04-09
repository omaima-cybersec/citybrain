import Link from "next/link";
export default function Navbar() {
 return (
<header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 backdrop-blur-md">
<nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
{/* زر ابدأ الآن */}
<Link href="/analysis">
<button className="rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:scale-105">
ابدأ الآن
</button>
</Link>
{/* الروابط */}
<div className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
<Link href="/" className="transition hover:text-purple-600">
الرئيسية
</Link>
<Link href="/about">عن النظام</Link>
 
<Link href="/analysis" className="transition hover:text-purple-600">
التحليل
</Link>
<Link href="/opportunities" className="transition hover:text-purple-600">
الفرص
</Link>
<Link href="/map" className="transition hover:text-purple-600">
الخريطة
</Link>
<Link href="/compare" className="transition hover:text-purple-600">
 المقارنة
</Link>
<Link
href="/dashboard"
className="text-purple-700 transition hover:text-purple-600"
>
Dashboard
</Link>
</div>
{/* Logo */}
<Link href="/" className="flex items-center gap-3">
<div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-br from-purple-600 to-fuchsia-500 font-bold text-white shadow-lg">
C
</div>
<div className="text-right">
<h1 className="text-xl font-bold text-slate-900">
CityBrain
</h1>
<p className="text-xs text-slate-500">
Smart Urban Intelligence
</p>
</div>
</Link>
</nav>
</header>
 );
}