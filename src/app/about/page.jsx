'use client';

import Image from 'next/image';
import {
  Award,
  Users,
  BookOpen,
  Globe,
  CheckCircle,
  Target,
} from 'lucide-react';

const team = [
  {
    name: 'دکتر امیر محمدی',
    role: 'مدیر آکادمی',
    image:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    desc: 'دکترای زبان‌شناسی از دانشگاه تهران با ۲۰ سال تجربه',
  },
  {
    name: 'سارا احمدی',
    role: 'استاد زبان انگلیسی',
    image:
      'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg',
    desc: 'فارغ‌التحصیل دانشگاه کمبریج، دارای مدرک CELTA',
  },
  {
    name: 'کاوه رضایی',
    role: 'استاد زبان آلمانی',
    image:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
    desc: 'بومی آلمانی با ۱۲ سال سابقه تدریس',
  },
  {
    name: 'مریم کریمی',
    role: 'مسئول روابط عمومی',
    image:
      'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg',
    desc: 'کارشناس ارشد مدیریت آموزشی',
  },
];

const milestones = [
  { year: '۱۳۸۷', event: 'تأسیس آکادمی زبان در تهران' },
  { year: '۱۳۹۰', event: 'افتتاح شعبه دوم و راه‌اندازی کلاس‌های آنلاین' },
  { year: '۱۳۹۵', event: 'اخذ مجوز رسمی از وزارت آموزش و پرورش' },
  { year: '۱۳۹۸', event: 'پذیرش بیش از ۲۰۰۰ دانش‌آموز در سال' },
  { year: '۱۴۰۱', event: 'راه‌اندازی سیستم آموزش Hybrid' },
  { year: '۱۴۰۳', event: 'رسیدن به ۱۰,۰۰۰ فارغ‌التحصیل موفق' },
];

const values = [
  {
    icon: Target,
    title: 'تعالی آموزشی',
    desc: 'استفاده از جدیدترین متدهای تدریس و محتوای آموزشی',
    color: 'blue',
  },
  {
    icon: Users,
    title: 'توجه فردی',
    desc: 'کلاس‌های کم‌جمعیت برای بازدهی بیشتر',
    color: 'emerald',
  },
  {
    icon: Globe,
    title: 'دیدگاه جهانی',
    desc: 'آماده‌سازی زبان‌آموزان برای ارتباط بین‌المللی',
    color: 'violet',
  },
  {
    icon: Award,
    title: 'کیفیت تضمین‌شده',
    desc: 'ارزیابی مداوم کیفیت آموزش و عملکرد',
    color: 'amber',
  },
];

const stats = [
  {
    icon: Users,
    value: '۱۰,۰۰۰+',
    label: 'دانش‌آموز فارغ‌التحصیل',
    color: 'blue',
  },
  {
    icon: BookOpen,
    value: '۶',
    label: 'زبان مختلف',
    color: 'emerald',
  },
  {
    icon: Award,
    value: '۱۵+',
    label: 'سال تجربه',
    color: 'amber',
  },
  {
    icon: Globe,
    value: '۹۸٪',
    label: 'رضایت دانش‌آموزان',
    color: 'rose',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-24" dir="rtl">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-l from-blue-700 via-blue-600 to-indigo-600 py-24">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute right-0 top-0 h-96 w-96 translate-x-1/3 -translate-y-1/3 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 -translate-x-1/3 translate-y-1/3 rounded-full bg-white blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-1 text-sm text-white backdrop-blur">
            بیش از ۱۵ سال تجربه آموزشی
          </span>

          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
            درباره آکادمی زبان
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-9 text-white/80">
            ما یک مرکز آموزشی پیشرو در زمینه تدریس زبان‌های خارجی هستیم که
            با هدف ارائه آموزش حرفه‌ای، مدرن و استاندارد فعالیت می‌کنیم.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-3xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div
                  className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-${stat.color}-50`}
                >
                  <stat.icon
                    className={`h-7 w-7 text-${stat.color}-600`}
                  />
                </div>

                <h3 className="mb-1 text-3xl font-black text-gray-900">
                  {stat.value}
                </h3>

                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
              ماموریت ما
            </span>

            <h2 className="mb-6 text-4xl font-black text-gray-900">
              آموزش زبان با استاندارد جهانی
            </h2>

            <p className="mb-6 leading-8 text-gray-600">
              ما باور داریم زبان، پلی برای ارتباط میان فرهنگ‌هاست.
              به همین دلیل تلاش می‌کنیم محیطی حرفه‌ای، مدرن و انگیزه‌بخش
              برای یادگیری زبان فراهم کنیم.
            </p>

            <p className="mb-8 leading-8 text-gray-600">
              با استفاده از اساتید متخصص، متدهای آموزشی روز دنیا و
              تکنولوژی‌های نوین، تجربه‌ای متفاوت از یادگیری را ارائه می‌دهیم.
            </p>

            <div className="space-y-4">
              {[
                'آموزش مطابق استانداردهای بین‌المللی',
                'محیط آموزشی حرفه‌ای و پویا',
                'پشتیبانی کامل زبان‌آموزان',
                'به‌روزرسانی مداوم متدها و محتوا',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
                    <CheckCircle className="h-5 w-5 text-emerald-600" />
                  </div>

                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[32px] shadow-2xl">
              <Image
                src="https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg"
                alt="کلاس زبان"
                width={800}
                height={600}
                className="h-[500px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 rounded-3xl bg-white p-6 shadow-2xl">
              <h3 className="text-4xl font-black text-blue-600">۱۵+</h3>
              <p className="mt-1 text-sm text-gray-500">سال تجربه آموزشی</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
              ارزش‌های ما
            </span>

            <h2 className="mb-4 text-4xl font-black text-gray-900">
              اصولی که به آن پایبندیم
            </h2>

            <p className="mx-auto max-w-2xl text-gray-500">
              ما تلاش می‌کنیم بهترین تجربه آموزشی را برای زبان‌آموزان ایجاد کنیم.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="group rounded-3xl border border-gray-100 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 transition-all duration-300 group-hover:bg-blue-600">
                  <value.icon className="h-8 w-8 text-blue-600 transition-all duration-300 group-hover:text-white" />
                </div>

                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {value.title}
                </h3>

                <p className="leading-7 text-gray-500">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
              تاریخچه
            </span>

            <h2 className="text-4xl font-black text-gray-900">
              مسیر رشد آکادمی
            </h2>
          </div>

          <div className="relative">
            <div className="absolute right-5 top-0 h-full w-1 rounded-full bg-gradient-to-b from-blue-600 to-blue-100" />

            <div className="space-y-10">
              {milestones.map((item, index) => (
                <div
                  key={index}
                  className="relative flex items-start gap-6 pr-16"
                >
                  <div className="absolute right-0 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-lg">
                    {item.year.slice(-2)}
                  </div>

                  <div className="w-full rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-100 hover:shadow-lg">
                    <span className="mb-2 block text-sm font-bold text-blue-600">
                      {item.year}
                    </span>

                    <p className="text-gray-700">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
              تیم ما
            </span>

            <h2 className="mb-4 text-4xl font-black text-gray-900">
              اساتید و متخصصان آکادمی
            </h2>

            <p className="text-gray-500">
              تیمی حرفه‌ای با تجربه بالا در آموزش زبان
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="mb-1 text-lg font-bold text-gray-900">
                    {member.name}
                  </h3>

                  <p className="mb-3 text-sm font-medium text-blue-600">
                    {member.role}
                  </p>

                  <p className="text-sm leading-7 text-gray-500">
                    {member.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}