"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "تلفن تماس",
    info: "۰۲۱-۸۸۸۸۸۸۸۸",
    sub: "شنبه تا پنجشنبه، ۸ تا ۲۱",
  },
  {
    icon: Mail,
    title: "ایمیل",
    info: "info@langacademy.ir",
    sub: "پاسخ‌دهی کمتر از ۲۴ ساعت",
  },
  {
    icon: MapPin,
    title: "آدرس",
    info: "تهران، خیابان ولیعصر",
    sub: "نزدیک مترو",
  },
  {
    icon: Clock,
    title: "ساعات کاری",
    info: "شنبه تا پنجشنبه",
    sub: "۸ تا ۲۱",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("لطفاً فیلدهای ضروری را پر کنید.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error();
      }

      setSuccess(true);

      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch {
      setError("خطا در ارسال پیام");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24" dir="rtl">
      
      {/* Hero */}

      <div className="bg-linear-to-l from-blue-700 to-blue-500 py-16">

        <div className="max-w-7xl mx-auto px-4 text-center">

          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            تماس با ما
          </h1>

          <p className="text-white/80">
            برای مشاوره یا ثبت‌نام با ما در ارتباط باشید
          </p>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Contact Info */}

          <div className="space-y-4">

            {contactInfo.map((item) => (

              <div
                key={item.title}
                className="bg-white rounded-xl p-5 border"
              >

                <div className="flex gap-4">

                  <item.icon className="w-6 h-6 text-blue-600" />

                  <div>

                    <div className="font-semibold">
                      {item.title}
                    </div>

                    <div className="text-gray-600 text-sm">
                      {item.info}
                    </div>

                    <div className="text-gray-400 text-xs">
                      {item.sub}
                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* Form */}

          <div className="lg:col-span-2 bg-white rounded-xl border p-8">

            {success ? (

              <div className="text-center py-16">

                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />

                <h3 className="text-xl font-bold mb-2">
                  پیام شما ارسال شد
                </h3>

                <p className="text-gray-500 mb-6">
                  به زودی با شما تماس می‌گیریم
                </p>

                <button
                  onClick={() => setSuccess(false)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg"
                >
                  ارسال پیام جدید
                </button>

              </div>

            ) : (

              <form onSubmit={handleSubmit} className="space-y-5">

                {error && (
                  <div className="text-red-500 text-sm">
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">

                  <input
                    type="text"
                    name="name"
                    placeholder="نام و نام خانوادگی"
                    value={form.name}
                    onChange={handleChange}
                    className="border rounded-lg px-4 py-3"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="ایمیل"
                    value={form.email}
                    onChange={handleChange}
                    className="border rounded-lg px-4 py-3"
                  />

                </div>

                <div className="grid sm:grid-cols-2 gap-4">

                  <input
                    type="tel"
                    name="phone"
                    placeholder="شماره تلفن"
                    value={form.phone}
                    onChange={handleChange}
                    className="border rounded-lg px-4 py-3"
                  />

                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="border rounded-lg px-4 py-3"
                  >
                    <option value="">موضوع</option>
                    <option value="registration">
                      ثبت نام
                    </option>
                    <option value="consultation">
                      مشاوره
                    </option>
                  </select>

                </div>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="پیام شما"
                  value={form.message}
                  onChange={handleChange}
                  className="border rounded-lg px-4 py-3 w-full"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center gap-2"
                >

                  {loading ? (
                    "در حال ارسال..."
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      ارسال پیام
                    </>
                  )}

                </button>

              </form>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}
