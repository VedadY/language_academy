import Image from "next/image";
import Link from "next/link";

export default function Logo({ variant = "default", transparent = false }) {
    const isHeaderTransparent = variant === "header" && transparent;

    return (
        <Link href="/" className="flex items-center gap-2 group">
            <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${isHeaderTransparent ? "bg-white" : "bg-blue-50"
                    }`}
            >
                <Image
                    src="/images/logo1.png"
                    alt="Andishe & Zaban Institute Logo"
                    width={300}
                    height={300}
                    priority
                    style={{ width: "auto", height: "auto" }}
                />
            </div>

            <div>
                <span
                    className={`text-xl font-bold transition-colors duration-300 ${isHeaderTransparent ? "text-white" : "text-white-900"
                        }`}
                >
                    آکادمی زبان
                </span>
                <span
                    className={`block text-xs transition-colors duration-300 ${isHeaderTransparent ? "text-white/70" : "text-blue-500"
                        }`}
                >
                    Language Academy
                </span>
            </div>
        </Link>
    );
}
