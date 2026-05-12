import Link from "next/link";
import { getCourses } from "@/lib/courses";

import {
    ArrowLeft,
    Sparkles,
    GraduationCap,
    Clock3,
    Users,
} from "lucide-react";


export default async function LearningPathSection() {

    const courses = await getCourses();

    return (
        <section className="relative py-28 overflow-hidden bg-blue-50">

            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-30" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-20">

                    <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                        <Sparkles className="w-4 h-4" />
                        مسیر حرفه‌ای یادگیری زبان
                    </div>

                    <h2 className="text-4xl sm:text-5xl font-black text-slate-900 leading-tight mb-6">
                        مسیر یادگیری در
                        <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                            {" "}آموزشگاه اندیشه و زبان
                        </span>
                    </h2>

                    <p className="text-slate-600 max-w-3xl mx-auto text-base sm:text-lg leading-8">
                        دوره‌های آموزشی ما به‌صورت مرحله‌ای و هدفمند طراحی شده‌اند
                        تا زبان‌آموزان بتوانند با یک مسیر شفاف، حرفه‌ای و استاندارد
                        از سطح پایه تا پیشرفته پیشرفت کنند.
                    </p>

                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

                    {courses.map((course, index) => (

                        <div
                            key={course.slug}
                            className="group relative bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl p-7 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                        >

                            {/* Glow Effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
                                <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 via-cyan-400/5 to-transparent" />
                            </div>

                            {/* Top Badge */}
                            <div className="flex items-center justify-between mb-6">

                                <div className="flex items-center gap-3">

                                    <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg">
                                        <GraduationCap className="w-7 h-7 text-white" />
                                    </div>

                                    <div>
                                        <span className="text-xs text-slate-400 font-medium">
                                            دوره شماره {index + 1}
                                        </span>

                                        {course.code && (
                                            <div className="text-blue-600 font-bold text-sm mt-1">
                                                {course.code}
                                            </div>
                                        )}
                                    </div>

                                </div>

                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-black text-slate-900 mb-4 leading-10 group-hover:text-blue-700 transition-colors duration-300">
                                {course.title}
                            </h3>

                            {/* Description */}
                            <p className="text-slate-600 text-sm leading-7 mb-7 min-h-22.5">
                                {course.description}
                            </p>

                            {/* Info */}
                            <div className="grid grid-cols-2 gap-4 mb-8">

                                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock3 className="w-4 h-4 text-blue-600" />
                                        <span className="text-xs text-slate-500">
                                            تعداد ترم
                                        </span>
                                    </div>

                                    <div className="text-lg font-black text-slate-900">
                                        {Array.isArray(course.terms)
                                            ? course.terms.length
                                            : course.terms}
                                    </div>
                                </div>

                                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Users className="w-4 h-4 text-cyan-600" />
                                        <span className="text-xs text-slate-500">
                                            گروه سنی
                                        </span>
                                    </div>

                                    <div className="text-lg font-black text-slate-900">
                                        {course.age || "عمومی"}
                                    </div>
                                </div>

                            </div>

                            {/* Button */}
                            <Link
                                href={`/courses/${course.slug}`}
                                className="relative overflow-hidden flex items-center justify-center gap-2 w-full bg-linear-to-r from-blue-600 to-cyan-500 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg hover:shadow-cyan-200 transition-all duration-300 group/button"
                            >

                                <span className="relative z-10">
                                    مشاهده جزئیات و شرکت در دوره
                                </span>

                                <ArrowLeft className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover/button:-translate-x-1" />

                                <div className="absolute inset-0 bg-linear-to-r from-cyan-500 to-blue-700 opacity-0 group-hover/button:opacity-100 transition duration-300" />

                            </Link>

                            {/* Decorative Corner */}
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition duration-500" />

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}