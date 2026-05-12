"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "./Logo";
import {
  Menu,
  X,
  GraduationCap,
  User,
  LogOut,
  ChevronDown,
  Zap,
} from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Next.js replacements
  const pathname = usePathname();
  const router = useRouter();

  // until auth is added
  const user = null;
  const profile = null;

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { to: "/", label: "خانه" },
    { to: "/courses", label: "دوره ها" },
    { to: "/shop", label: "فروشگاه کتاب" },
    { to: "/blog", label: "وبلاگ" },
    { to: "/about", label: "درباره ما" },
    { to: "/contact", label: "تماس با ما" },
  ];

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  function handleSignOut() {
    router.push("/");
  }

  function handleDemoLogin() {
    router.push("/dashboard");
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${transparent
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
        }`}
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-18 py-3">


          <Logo variant="header" transparent={transparent} />



          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                href={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${pathname === link.to
                    ? transparent
                      ? "bg-white/20 text-white"
                      : "bg-blue-50 text-blue-600"
                    : transparent
                      ? "text-white/90 hover:bg-white/15 hover:text-white"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              <>
                <button
                  onClick={handleDemoLogin}
                  className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg ${transparent
                      ? "bg-amber-400/90 text-amber-900 hover:bg-amber-300"
                      : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                    }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  ورود آزمایشی
                </button>

                <Link
                  href="/login"
                  className={`px-4 py-2 text-sm ${transparent
                      ? "text-white/90 hover:bg-white/15 hover:text-white"
                      : "text-gray-600 hover:text-gray-900"
                    }`}
                >
                  ورود
                </Link>

                <Link
                  href="/register"
                  className={`px-5 py-2 text-sm font-medium rounded-xl ${transparent
                      ? "bg-white text-blue-600 hover:bg-white/90"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                    } shadow-sm`}
                >
                  ثبت‌نام رایگان
                </Link>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm ${transparent
                      ? "bg-white/20 text-white hover:bg-white/30"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  <div className="w-7 h-7 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    U
                  </div>

                  <span>پروفایل</span>
                  <ChevronDown
                    className={`w-4 h-4 transition ${userMenuOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {userMenuOpen && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border">
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50"
                    >
                      <User className="w-4 h-4" />
                      پنل کاربری
                    </Link>

                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" />
                      خروج
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg ${transparent
                ? "text-white hover:bg-white/15"
                : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                href={link.to}
                className={`block px-4 py-3 rounded-lg text-sm ${pathname === link.to
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-50"
                  }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-3 border-t mt-3 flex flex-col gap-2">
              {!user ? (
                <>
                  <button
                    onClick={handleDemoLogin}
                    className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-amber-700 bg-amber-50 rounded-lg"
                  >
                    <Zap className="w-4 h-4" />
                    ورود آزمایشی
                  </button>

                  <Link href="/login" className="px-4 py-3 text-sm bg-gray-50 text-center rounded-lg">
                    ورود
                  </Link>

                  <Link href="/register" className="px-4 py-3 text-sm bg-blue-600 text-white text-center rounded-lg">
                    ثبت‌نام رایگان
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/dashboard" className="px-4 py-3 text-sm hover:bg-gray-50 rounded-lg">
                    پنل کاربری
                  </Link>

                  <button onClick={handleSignOut} className="px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg">
                    خروج
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
