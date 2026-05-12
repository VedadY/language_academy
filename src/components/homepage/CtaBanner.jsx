import { ArrowLeft, Star, Users, BookOpen, Award, ChevronLeft, Play, CheckCircle, TrendingUp } from "lucide-react";
import Link from "next/link";


export default function CtaBanner() {
  return (
     <section className="py-20 bg-linear-to-l from-blue-700 to-blue-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 right-8 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-8 left-8 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">آماده‌ای یادگیری را شروع کنی؟</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            همین الان ثبت‌نام کن و با دریافت مشاوره رایگان، بهترین دوره را برای خودت انتخاب کن.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/register" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 shadow-lg">
              ثبت‌نام رایگان
            </Link>
            <Link href="/contact" className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-base transition-all duration-200">
              مشاوره رایگان
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-white/70 text-sm">
            {['بدون نیاز به پیش‌ثبت‌نام', 'اولین جلسه رایگان', 'ضمانت کیفیت آموزش'].map(item => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-300" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
  )
}
