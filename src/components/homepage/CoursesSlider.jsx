"use client";

import Link from "next/link";


import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import {
    ArrowLeft,
    GraduationCap,
    Clock3,
    Users,
    Sparkles,
} from "lucide-react";

export default function CoursesSlider({courses}) {

    return (
        <section className="relative overflow-hidden py-24 bg-blue-50">
            <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}

                <div className="text-center mb-16">

                    <div className="inline-flex items-center gap-2 bg-white border border-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-bold shadow-sm mb-6">

                        <Sparkles className="w-4 h-4" />
                        دوره‌های آموزشی حرفه‌ای

                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6">

                        مسیر یادگیری در
                        <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                            {" "}آموزشگاه اندیشه و زبان
                        </span>

                    </h2>

                    <p className="max-w-2xl mx-auto text-slate-600 leading-8 text-sm sm:text-base">

                        یادگیری حرفه‌ای با متدهای مدرن آموزشی، اساتید باتجربه و مسیر
                        استاندارد رشد

                    </p>

                </div>

                {/* Slider */}

                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={24}
                    pagination={{
                        clickable: true,
                        dynamicBullets: true,
                    }}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                    }}
                    speed={800}
                    loop
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        480: {
                            slidesPerView: 1.15,
                        },
                        640: {
                            slidesPerView: 1.5,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    className="pb-16!"
                >

                    {courses.map((course, index) => (

                        <SwiperSlide key={course.slug} className="h-auto ">

                            <div className="group relative flex flex-col  h-full rounded-[30px] border border-white/60 bg-white/80 backdrop-blur-xl p-6 sm:p-7 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(59,130,246,0.15)] hover:border-cyan-200">

                                {/* Hover Glow */}

                                <div className="absolute inset-0 rounded-[30px] opacity-0 group-hover:opacity-100 transition duration-500 bg-linear-to-br from-cyan-100/40 via-transparent to-blue-100/40" />

                                {/* Top */}

                                <div className="relative flex items-start gap-4 mb-7">

                                    <div className="relative shrink-0">

                                        <div className="absolute inset-0 bg-cyan-300 blur-2xl opacity-30 group-hover:opacity-60 transition" />

                                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-linear-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg">

                                            <GraduationCap className="w-7 h-7 text-white" />

                                        </div>

                                    </div>

                                    {/* Title + Code */}

                                    <div className="flex-1 min-w-0">

                                        <span className="text-xs text-slate-400 block mb-1">
                                            دوره {index + 1}
                                        </span>

                                        {course.code && (
                                            <div className="text-blue-600 font-extrabold text-sm mb-2">
                                                {course.code}
                                            </div>
                                        )}

                                        <h3
                                            dir="ltr"
                                            className="text-left text-lg sm:text-xl font-black text-slate-900 leading-8 group-hover:text-blue-700 transition wrap-break-word"
                                        >
                                            {course.title}
                                        </h3>

                                    </div>

                                </div>

                                {/* Content */}

                                <div className="relative flex flex-col flex-1">



                                    {/* Description */}

                                    <p className="text-slate-600 text-sm leading-8 mb-8 line-clamp-3 flex-1">

                                        {course.description}

                                    </p>

                                    {/* Info */}

                                    <div className="grid grid-cols-2 gap-4 mb-8">

                                        <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4">

                                            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">

                                                <Clock3 className="w-4 h-4 text-blue-600" />
                                                تعداد ترم

                                            </div>

                                            <div className="text-slate-900 text-2xl font-black">

                                                {Array.isArray(course.terms)
                                                    ? course.terms.length
                                                    : course.terms}

                                            </div>

                                        </div>

                                        <div className="rounded-2xl bg-cyan-50 border border-cyan-100 p-4">

                                            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">

                                                <Users className="w-4 h-4 text-cyan-600" />
                                                گروه سنی

                                            </div>

                                            <div className="text-slate-900 text-sm sm:text-lg font-black">

                                                {course.age || "عمومی"}

                                            </div>

                                        </div>

                                    </div>

                                    {/* Button */}

                                    <Link
                                        href={`/courses/${course.slug}`}
                                        className="relative overflow-hidden flex items-center justify-center gap-2 w-full rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(6,182,212,0.25)]"
                                    >

                                        <span className="absolute inset-0 opacity-0 hover:opacity-100 transition bg-white/10" />

                                        مشاهده جزئیات دوره

                                        <ArrowLeft className="w-4 h-4" />

                                    </Link>

                                </div>

                            </div>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </div>

            {/* Custom Pagination */}



        </section>
    );
}