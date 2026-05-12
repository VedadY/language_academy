import { ArrowLeft, Star, Users, BookOpen, Award, ChevronLeft, Play, CheckCircle, TrendingUp } from "lucide-react";
const testimonials = [
  { name: "سارا محمدی", course: "انگلیسی پیشرفته", text: "با آموزش‌های این آکادمی توانستم در آزمون آیلتس نمره ۷.۵ بگیرم.", avatar: "S", rating: 5 },
  { name: "علی رضایی", course: "آلمانی مقدماتی", text: "استادها بسیار حرفه‌ای هستند و متد آموزشی کاملاً به‌روز.", avatar: "ع", rating: 5 },
  { name: "نیلوفر احمدی", course: "فرانسوی متوسط", text: "محیط آکادمی خیلی دوستانه و انگیزه‌بخش است.", avatar: "ن", rating: 5 },
];

export default function Testimonials() {
    return (
        <section className="py-20 bg-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">نظر زبان‌آموزان ما</h2>
                    <p className="text-gray-500">تجربه واقعی دانش‌آموزان آکادمی</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map(t => (
                        <div key={t.name} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-1 mb-4">
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                                ))}
                            </div>
                            <p className="text-gray-600 text-sm leading-7 mb-5">"{t.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-base">
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                                    <div className="text-xs text-gray-400">{t.course}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
