'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Users, Clock, ChevronDown, Book as BookIcon } from 'lucide-react';

const LANGUAGES = ['همه', 'انگلیسی', 'آلمانی', 'فرانسوی', 'ایتالیایی', 'اسپانیایی'];
const LEVELS = ['همه سطوح', 'مقدماتی', 'متوسط', 'پیشرفته'];
const TYPES = ['همه محصولات', 'دوره آموزشی', 'کتاب'];

function formatPrice(price) {
  return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
}

export default function ShopClient({ initialProducts }) {
  const [filtered, setFiltered] = useState(initialProducts);
  const [language, setLanguage] = useState('همه');
  const [level, setLevel] = useState('همه سطوح');
  const [type, setType] = useState('همه محصولات');

  useEffect(() => {
    let result = initialProducts;
    
    if (language !== 'همه') result = result.filter(p => p.language === language);
    if (level !== 'همه سطوح') result = result.filter(p => p.level === level);
    
    if (type === 'دوره آموزشی') result = result.filter(p => p.type === 'course');
    if (type === 'کتاب') result = result.filter(p => p.type === 'book');

    setFiltered(result);
  }, [language, level, type, initialProducts]);

  return (
    <div className="min-h-screen bg-gray-50 pt-24" dir="rtl">
      {/* Hero Section */}
      <div className="bg-gradient-to-l from-blue-700 to-blue-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">فروشگاه آکادمی</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            بهترین دوره‌های ویدئویی و کتاب‌های خودآموز زبان را اینجا پیدا کنید
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter Bar */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-8 flex flex-wrap gap-6 items-center shadow-sm">
          {/* نوع محصول */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">نوع:</span>
            <select 
              onChange={(e) => setType(e.target.value)}
              className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm focus:outline-none"
            >
              {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* زبان */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">زبان:</span>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map(l => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    language === l ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* سطح */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">سطح:</span>
            <div className="relative">
              <select
                value={level}
                onChange={e => setLevel(e.target.value)}
                className="appearance-none bg-gray-100 text-gray-700 px-4 py-1.5 pr-8 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <span className="text-sm text-gray-400 mr-auto">{filtered.length} مورد یافت شد</span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">محصولی با این فیلترها یافت نشد.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(product => (
              <div key={product._id} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-1">
                <div className="relative overflow-hidden h-48">
                  <img src={product.image_url} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3">
                    <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-medium">{product.language}</span>
                  </div>
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-white/90 text-gray-700 text-xs px-3 py-1 rounded-full font-medium">
                        {product.type === 'course' ? 'دوره' : 'کتاب'}
                    </span>
                    {product.level && (
                        <span className="bg-white/90 text-gray-700 text-xs px-3 py-1 rounded-full font-medium">{product.level}</span>
                    )}
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{product.title}</h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-6">{product.description}</p>
                  
                  {/* اطلاعات متغیر بر اساس نوع محصول */}
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-4 pb-4 border-b border-gray-50">
                    <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" /> 
                        {product.type === 'course' ? product.instructor : product.author}
                    </span>
                    <span className="flex items-center gap-1">
                        {product.type === 'course' ? (
                            <><Clock className="w-4 h-4" /> {product.duration_weeks} هفته</>
                        ) : (
                            <><BookIcon className="w-4 h-4" /> {product.pages} صفحه</>
                        )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-blue-600">{formatPrice(product.price)}</span>
                    <Link
                      href={`/shop/${product._id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    >
                      مشاهده و خرید
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
