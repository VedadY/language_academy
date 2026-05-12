'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    title: 'تلفن تماس',
    info: '۰۲۱-۸۸۸۸۸۸۸۸',
    sub: 'شنبه تا پنجشنبه، ۸ تا ۲۱',
  },
  {
    icon: Mail,
    title: 'ایمیل',
    info: 'info@langacademy.ir',
    sub: 'پاسخ‌دهی در کمتر از ۲۴ ساعت',
  },
  {
    icon: MapPin,
    title: 'آدرس',
    info: 'تهران، خیابان ولیعصر، پلاک ۱۲۳',
    sub: 'نزدیک ایستگاه مترو میرداماد',
  },
  {
    icon: Clock,
    title: 'ساعات کاری',
    info: 'شنبه تا پنجشنبه: ۸ تا ۲۱',
    sub: 'جمعه: ۹ تا ۱۳',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError('لطفاً فیلدهای ضروری را کامل کنید.');
      return;
    }

    setLoading(true);
    setError('');

    // شبیه‌سازی ارسال فرم
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24" dir="rtl">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-l from-blue-700 via-blue-600 to-indigo-600 py-24">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute right-0 top-0 h-96 w-96 translate-x-1/3 -translate-y-1/3 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 -translate-x-1/3 translate-y-1/3 rounded-full bg-white blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-1 text-sm text-white backdrop-blur">
            ارتباط مستقیم با تیم پشتیبانی
          </span>

          <h1 className="mb-6 text-4xl font-black text-white md:text-6xl">
            تماس با ما
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-8 text-white/80">
            هر سوال، پیشنهاد یا درخواستی دارید از طریق فرم زیر با ما در ارتباط باشید.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {/* Contact Info */}
          <div className="space-y-5">
            {contactInfo.map((item) => (
              <div
                key={item.title}
                className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 transition-all duration-300 group-hover:bg-blue-600">
                    <item.icon className="h-6 w-6 text-blue-600 transition-all duration-300 group-hover:text-white" />
                  </div>

                  <div>
                    <h3 className="mb-1 font-bold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="text-gray-700">{item.info}</p>

                    <span className="mt-1 block text-sm text-gray-400">
                      {item.sub}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Map */}
            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
              <div className="relative h-72 w-full">
                <Image
                  src="https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg"
                  alt="موقعیت مکانی"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm lg:p-10">
              {success ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">
                    <CheckCircle className="h-12 w-12 text-emerald-600" />
                  </div>

                  <h2 className="mb-3 text-3xl font-black text-gray-900">
                    پیام شما ارسال شد
                  </h2>

                  <p className="mb-8 max-w-md leading-8 text-gray-500">
                    کارشناسان ما در کوتاه‌ترین زمان ممکن با شما تماس خواهند گرفت.
                  </p>

                  <button
                    onClick={() => setSuccess(false)}
                    className="rounded-2xl bg-blue-600 px-8 py-3 font-medium text-white transition-all duration-300 hover:bg-blue-700"
                  >
                    ارسال پیام جدید
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-10">
                    <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
                      فرم تماس
                    </span>

                    <h2 className="mb-3 text-3xl font-black text-gray-900">
                      ارسال پیام
                    </h2>

                    <p className="text-gray-500">
                      فرم زیر را تکمیل کنید تا در اسرع وقت با شما تماس بگیریم.
                    </p>
                  </div>

                  {error && (
                    <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-4 text-sm text-red-600">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          نام و نام خانوادگی
                          <span className="mr-1 text-red-500">*</span>
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="مثال: علی احمدی"
                          className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition-all placeholder:text-gray-300 focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          ایمیل
                          <span className="mr-1 text-red-500">*</span>
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="example@email.com"
                          className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition-all placeholder:text-gray-300 focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Phone */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          شماره تلفن
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                          className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition-all placeholder:text-gray-300 focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      {/* Subject */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          موضوع
                        </label>

                        <select
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 transition-all focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">انتخاب کنید</option>
                          <option value="ثبت‌نام">
                            ثبت‌نام در دوره
                          </option>
                          <option value="مشاوره">
                            درخواست مشاوره
                          </option>
                          <option value="پرداخت">
                            سوال مالی
                          </option>
                          <option value="سایر">
                            سایر موارد
                          </option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        پیام
                        <span className="mr-1 text-red-500">*</span>
                      </label>

                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={6}
                        placeholder="پیام خود را اینجا بنویسید..."
                        className="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm transition-all placeholder:text-gray-300 focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    {/* Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 font-semibold text-white shadow-lg shadow-blue-100 transition-all duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
                    >
                      {loading ? (
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      ) : (
                        <>
                          <Send className="h-5 w-5" />
                          ارسال پیام
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}