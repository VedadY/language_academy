import Link from "next/link";
import {
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  //   Instagram,
  //   Twitter,
  //   Youtube,
} from "lucide-react";
import Vedadweb from "./signature/Vedadweb";
import Logo
  from "./Logo";
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="footer" />

            <p className="text-sm text-gray-400 leading-7 mb-6">
              بهترین مرکز آموزش زبان‌های خارجی با بیش از ۱۵ سال تجربه و
              هزاران فارغ‌التحصیل موفق در سراسر ایران.
            </p>

            <div className="flex items-center gap-3">
              {/* <a
                href="#"
                className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a> */}

              {/* <a
                href="#"
                className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>

              <a
                href="#"
                className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              دسترسی سریع
            </h3>

            <ul className="space-y-3">
              {[
                { href: "/", label: "صفحه اصلی" },
                { href: "/courses", label: "دوره‌های آموزشی" },
                { href: "/blog", label: "وبلاگ" },
                { href: "/about", label: "درباره ما" },
                { href: "/contact", label: "تماس با ما" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              دوره‌های محبوب
            </h3>

            <ul className="space-y-3">
              {[
                "انگلیسی عمومی",
                "انگلیسی پیشرفته",
                "آلمانی مقدماتی",
                "فرانسوی متوسط",
                "ایتالیایی",
                "اسپانیایی",
              ].map((course) => (
                <li key={course}>
                  <Link
                    href="/courses"
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              اطلاعات تماس
            </h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-blue-400" />
                </div>

                <span className="text-sm text-gray-400 leading-6">
                  تهران، خیابان ولیعصر، پلاک ۱۲۳، طبقه دوم
                </span>
              </li>

              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-blue-400" />
                </div>

                <span className="text-sm text-gray-400">
                  ۰۲۱-۸۸۸۸۸۸۸۸
                </span>
              </li>

              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>

                <span className="text-sm text-gray-400">
                  info@langacademy.ir
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom */}
        <div>
          <Vedadweb color="bg-blue-500 bg-clip-text text-transparent" />
        </div>
      </div>
    </footer>
  );
}
