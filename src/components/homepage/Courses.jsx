import React from 'react'
import { Users, BookOpen, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { getProducts } from "@/lib/shop";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}

export default async  function Courses() {
      const products = await getProducts();

    return (
        <section className="py-20 bg-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3">دوره‌های محبوب</h2>
                        <p className="text-gray-500">پرطرفدارترین دوره‌های آکادمی ما</p>
                    </div>
                    <Link href="/courses" className="hidden sm:flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors">
                        مشاهده همه
                        <ChevronLeft className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {products.map(course => (
                        <div key={course._id} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1">
                            <div className="relative overflow-hidden h-48">
                                <img src={course.image_url} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-3 right-3">
                                    <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-medium">{course.language}</span>
                                </div>
                                <div className="absolute top-3 left-3">
                                    <span className="bg-white/90 text-gray-700 text-xs px-3 py-1 rounded-full font-medium">{course.level}</span>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-gray-900 text-lg mb-2">{course.title}</h3>
                                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{course.description}</p>
                                <div className="flex items-center justify-between text-sm text-gray-400 mb-4 pb-4 border-b border-gray-50">
                                    <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {course.instructor}</span>
                                    <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> {course.duration_weeks} هفته</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-blue-600 text-base">{formatPrice(course.price)}</span>
                                    <Link href="/courses" className="bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                                        اطلاعات بیشتر
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
