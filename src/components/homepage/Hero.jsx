import React from 'react'
import Image from "next/image";
import Link from 'next/link';
import { ArrowLeft , Play , Book} from "lucide-react";


const heroStats = [
    { value: "۱۵+", label: "سال تجربه" },
    { value: "۱۰,۰۰۰+", label: "دانش‌آموز" },
    { value: "۶", label: "زبان مختلف" },
    { value: "۹۸٪", label: "رضایت زبان‌آموزان" },
];


export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-around overflow-hidden">

            <div className="absolute inset-0">

                <Image
                    src="/images/homepage.jpg"
                    alt="hero"
                    fill
                    priority
                    sizes="(max-width: 640px) 0px, 100vw"
                    className="hidden sm:block object-cover"
                />


                <Image
                    src="/images/homepagemob.jpg"
                    alt="hero mobile"
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 0px"
                    className="block sm:hidden object-cover"
                />


                <div className="absolute inset-0 bg-linear-to-l from-blue-900/90 to-white-900/80"></div>
            </div>

            <div className="relative max-w-7xl px-4 py-32 text-right">
                <div className="max-w-2xl">

                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                        <span className="text-white/90 text-xs sm:text-sm font-medium">
                            ثبت‌ نام ترم جدید آغاز شد
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                        زبان جهان را
                        <span className="text-yellow-500"> به زبان خود </span>
                        <br />
                        یاد بگیر
                    </h1>

                    <p className="text-sm sm:text-base md:text-lg text-white/80 leading-relaxed mb-10 max-w-xl">
                        با بهترین متدهای روز دنیا، زیر نظر اساتید مجرب، مسیر یادگیری زبان خود را شروع کنید.
                        بیش از ۱۰ هزار نفر به ما اعتماد کرده‌اند.
                    </p>

                    <div className="flex flex-wrap gap-4">

                        <Link
                            href="/courses"
                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-7 py-4 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 shadow-lg shadow-blue-900/30 hover:shadow-blue-900/50 hover:-translate-y-0.5"
                        >
                            مشاهده دوره‌ها
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-7 py-4 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200"
                        >
                            فروشگاه کتاب

                            <Book className="w-5 h-5" />

                        </Link>

                    </div>

                </div>

                <div className="absolute sm:left-auto mt-10">
                    <div className="grid grid-cols-4  gap-4 max-w-2xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
                        {heroStats.map(stat => (
                            <div key={stat.value} className="text-center">
                                <div className="text-xl sm:text-2xl font-bold text-white">{stat.value}</div>
                                <div className="text-xs sm:text-sm text-white/70 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            <div>
            </div>

        </section>
    )
}
