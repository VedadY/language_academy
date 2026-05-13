import React from 'react'
import { ArrowLeft, Star, Users, BookOpen, Award, ChevronLeft, Play, CheckCircle, TrendingUp } from "lucide-react";

const features = [
    { icon: BookOpen, title: "آموزش حضوری و آنلاین", desc: "انعطاف کامل در انتخاب روش یادگیری" },
    { icon: Award, title: "گواهینامه معتبر", desc: "مدرک قابل ترجمه برای مهاجرت" },
    { icon: Users, title: "کلاس‌های کوچک", desc: "توجه ویژه به هر زبان‌آموز" },
    { icon: TrendingUp, title: "پیگیری پیشرفت", desc: "داشبورد شخصی برای هر دانش‌آموز" },
];


export default function Features() {
    return (
        <section className="relative py-24 overflow-hidden bg-blue-50">

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-right max-w-3xl  mb-16">

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
                        <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                        مزایای یادگیری با ما
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                        چرا
                        <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"> آکادمی زبان </span>
                        انتخاب مناسبیه؟
                    </h2>

                    <p className="text-gray-500 text-sm sm:text-base leading-8 mt-6">
                        ما متعهد به ارائه یک تجربه آموزشی حرفه‌ای، مدرن و نتیجه‌محور
                        برای تمام زبان‌آموزان هستیم تا مسیر یادگیری ساده‌تر،
                        سریع‌تر و لذت‌بخش‌تر شود.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                    {features.map((f, index) => (
                        <div
                            key={f.title}
                            className="group relative bg-white/80 backdrop-blur-xl border border-white rounded-3xl p-7 overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-100/80 transition-all duration-500"
                        >

                            {/* Hover Glow */}
                            <div className="absolute inset-0 bg-linear-to-b from-blue-500/0 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {/* Number */}
                            <div className="absolute top-5 left-5 text-5xl font-black text-gray-100 group-hover:text-blue-50 transition-colors duration-500">
                                0{index + 1}
                            </div>

                            {/* Icon */}
                            <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-blue-100 to-cyan-100 group-hover:from-blue-600 group-hover:to-cyan-500 flex items-center justify-center mb-6 shadow-lg transition-all duration-500">

                                <f.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-500" />
                            </div>

                            {/* Content */}
                            <div className="relative">

                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    {f.title}
                                </h3>

                                <p className="text-gray-500 leading-7 text-sm">
                                    {f.desc}
                                </p>
                            </div>

                            {/* Bottom Line */}
                            <div className="relative mt-6 w-12 h-1 rounded-full bg-blue-100 group-hover:w-24 group-hover:bg-blue-600 transition-all duration-500"></div>

                        </div>
                    ))}

                </div>
            </div>
        </section>

    )
}
