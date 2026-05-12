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
        <section className="py-20 bg-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">چرا آکادمی زبان؟</h2>
                    <p className="text-gray-500 max-w-xl mx-auto">ما متعهد به ارائه بهترین تجربه یادگیری برای هر دانش‌آموز هستیم.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map(f => (
                        <div key={f.title} className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300 group">
                            <div className="w-12 h-12 bg-blue-50 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
                                <f.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                            <p className="text-sm text-gray-500 leading-6">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
