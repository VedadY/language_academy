import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Book } from "lucide-react";

const heroStats = [
    { value: "۱۵+", label: "سال تجربه" },
    { value: "۱۰,۰۰۰+", label: "دانش‌آموز" },
    { value: "۶", label: "زبان مختلف" },
    { value: "۹۸٪", label: "رضایت زبان‌آموزان" },
];

const languages = ["English", "German", "French", "Turkish"];

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden flex items-center">

            {/* Background */}
            <div className="absolute inset-0">

                <Image
                    src="/images/homepage.jpg"
                    alt="hero"
                    fill
                    priority
                    className="hidden sm:block object-cover"
                />

                <Image
                    src="/images/homepagemob.jpg"
                    alt="hero mobile"
                    fill
                    priority
                    className="block sm:hidden object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-l from-blue-950/95 via-blue-900/70 " />

                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px]" />

                {/* Glow */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-3xl rounded-full" />

                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-400/10 blur-3xl rounded-full" />
            </div>

            {/* Floating Cards */}
            {/* <div className="absolute top-28 left-10 hidden xl:block animate-[float_6s_ease-in-out_infinite]">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 w-60 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-yellow-400 flex items-center justify-center text-black font-bold text-lg">
              EN
            </div>

            <div>
              <p className="text-white font-semibold">
                آموزش زبان انگلیسی
              </p>

              <p className="text-white/70 text-sm mt-1">
                از مبتدی تا پیشرفته
              </p>
            </div>
          </div>
        </div>
      </div> */}



            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">

                <div className="max-w-2xl">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-8 shadow-lg">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>

                        <span className="text-white/90 text-xs sm:text-sm font-medium">
                            ثبت‌ نام ترم جدید آغاز شد
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight">

                        زبان جهان را

                        <span className="block text-yellow-400 mt-2">
                            به زبان خود یاد بگیر
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-sm sm:text-base md:text-lg text-white/75 leading-8 mt-8 max-w-xl">
                        با بهترین متدهای روز دنیا، زیر نظر اساتید مجرب،
                        مسیر یادگیری زبان خود را شروع کنید.
                        بیش از ۱۰ هزار نفر به ما اعتماد کرده‌اند.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col md:flex-row gap-4 mt-10">

                        <Link
                            href="/courses"
                            className="flex w-full justify-center items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-7 py-4 rounded-2xl font-semibold text-sm sm:text-base transition-all duration-300 shadow-xl shadow-blue-950/40 hover:-translate-y-1"
                        >
                            مشاهده دوره‌ها

                            <ArrowLeft className="w-5 h-5" />
                        </Link>

                        <Link
                            href="/shop"
                            className="flex w-full justify-center items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-7 py-4 rounded-2xl font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-1"
                        >
                            فروشگاه کتاب

                            <Book className="w-5 h-5" />
                        </Link>

                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14">

                        {heroStats.map((stat) => (
                            <div
                                key={stat.value}
                                className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-center"
                            >
                                <div className="text-2xl sm:text-3xl font-black text-white">
                                    {stat.value}
                                </div>

                                <div className="text-xs sm:text-sm text-white/70 mt-2">
                                    {stat.label}
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </section>
    );
}
