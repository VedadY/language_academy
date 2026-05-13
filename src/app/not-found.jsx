import Link from "next/link";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-b from-white to-zinc-100 px-6">
      <div className="w-full max-w-xl text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Logo onlyLogo />
        </div>

        {/* 404 */}
        <h1 className="text-8xl font-black tracking-tight text-blue-600  md:text-9xl">
          404
        </h1>

        {/* Title */}
        <h2 className="mt-4 text-2xl font-extrabold text-blue-600  md:text-3xl">
          صفحه مورد نظر پیدا نشد
        </h2>

        {/* Description */}
        <p className="mt-4 leading-8 text-zinc-500">
          صفحه‌ای که به دنبال آن هستید وجود ندارد، حذف شده یا آدرس آن
          اشتباه وارد شده است.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="flex h-12 items-center justify-center rounded-2xl bg-blue-600 px-8 text-sm font-bold text-white transition-all hover:scale-[1.02] hover:opacity-90"
          >
            بازگشت به صفحه اصلی
          </Link>

         
        </div>

        {/* Footer text */}
        <div className="mt-14 text-xs text-zinc-400">
          Language Academy
        </div>
      </div>
    </div>
  );
}
