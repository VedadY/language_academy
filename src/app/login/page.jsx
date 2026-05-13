// "use client";

// import { useState } from "react";

// export default function LoginPage() {
//   const [step, setStep] = useState(1);
//   const [phone, setPhone] = useState("");
//   const [code, setCode] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const sendOtp = async () => {
//     if (!/^09\d{9}$/.test(phone)) {
//       setError("شماره موبایل نامعتبر است");
//       return;
//     }

//     setLoading(true);
//     setError("");

//     const res = await fetch("/api/send-otp", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ phone }),
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       setError(data.error);
//       setLoading(false);
//       return;
//     }

//     setStep(2);
//     setLoading(false);
//   };

//   const verifyOtp = async () => {
//     if (!/^\d{4,6}$/.test(code)) {
//       setError("کد وارد شده نامعتبر است");
//       return;
//     }

//     setLoading(true);
//     setError("");

//     const res = await fetch("/api/verify-otp", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ phone, code }),
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       setError(data.error);
//       setLoading(false);
//       return;
//     }

//     alert("ورود موفق 🎉");
//     setLoading(false);
//   };

//   return (
//     <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">
//       <div className="w-full max-w-md rounded-3xl bg-white shadow-xl border border-blue-100 p-8">
        
//         {/* Logo */}
//         <div className="flex justify-center mb-6">
//           <div className="w-16 h-16 rounded-2xl bg-[#1348e6] flex items-center justify-center shadow-lg">
//             <span className="text-white text-2xl font-bold">O</span>
//           </div>
//         </div>

//         {/* Title */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-black text-gray-800">
//             ورود به حساب
//           </h1>

//           <p className="text-gray-500 mt-2 text-sm">
//             برای ادامه شماره موبایل خود را وارد کنید
//           </p>
//         </div>

//         {/* Step 1 */}
//         {step === 1 && (
//           <div className="space-y-5">
//             <div>
//               <label className="text-sm text-gray-600 block mb-2">
//                 شماره موبایل
//               </label>

//               <input
//                 type="tel"
//                 placeholder="09123456789"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 className="w-full h-14 rounded-2xl border border-blue-100 bg-blue-50 px-4 text-center text-lg outline-none focus:border-[#1348e6] focus:ring-4 focus:ring-blue-100 transition"
//               />
//             </div>

//             <button
//               onClick={sendOtp}
//               disabled={loading}
//               className="w-full h-14 rounded-2xl bg-[#1348e6] text-white font-bold text-lg shadow-lg shadow-blue-200 hover:scale-[1.01] active:scale-[0.99] transition disabled:opacity-50"
//             >
//               {loading ? "در حال ارسال..." : "ارسال کد تایید"}
//             </button>
//           </div>
//         )}

//         {/* Step 2 */}
//         {step === 2 && (
//           <div className="space-y-5">
//             <div>
//               <label className="text-sm text-gray-600 block mb-2">
//                 کد تایید
//               </label>

//               <input
//                 type="text"
//                 inputMode="numeric"
//                 placeholder="----"
//                 value={code}
//                 onChange={(e) => setCode(e.target.value)}
//                 className="w-full h-14 rounded-2xl border border-blue-100 bg-blue-50 px-4 text-center text-2xl tracking-[10px] outline-none focus:border-[#1348e6] focus:ring-4 focus:ring-blue-100 transition"
//               />
//             </div>

//             <button
//               onClick={verifyOtp}
//               disabled={loading}
//               className="w-full h-14 rounded-2xl bg-[#1348e6] text-white font-bold text-lg shadow-lg shadow-blue-200 hover:scale-[1.01] active:scale-[0.99] transition disabled:opacity-50"
//             >
//               {loading ? "در حال بررسی..." : "تایید و ورود"}
//             </button>

//             <button
//               onClick={() => setStep(1)}
//               className="w-full text-sm text-[#1348e6] font-medium hover:underline"
//             >
//               تغییر شماره موبایل
//             </button>
//           </div>
//         )}

//         {/* Error */}
//         {error && (
//           <div className="mt-6 rounded-2xl bg-red-50 border border-red-100 px-4 py-3 text-center text-sm text-red-600">
//             {error}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const [step, setStep] = useState(1);

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [timer, setTimer] = useState(120);
  const [canResend, setCanResend] = useState(false);

  const inputsRef = useRef([]);

  // TIMER
  useEffect(() => {
    let interval;

    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    if (timer === 0) {
      setCanResend(true);
    }

    return () => clearInterval(interval);
  }, [timer, step]);

  // FORMAT TIMER
  const formatTime = () => {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;

    return `${minutes}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  // SEND OTP
  const sendOtp = async () => {
    if (!/^09\d{9}$/.test(phone)) {
      setError("شماره موبایل معتبر نیست");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/send-otp", {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.error || "خطا در ارسال کد"
        );

        setLoading(false);
        return;
      }

      setStep(2);

      setTimer(120);

      setCanResend(false);

      setOtp(["", "", "", ""]);

      setTimeout(() => {
        inputsRef.current[0]?.focus();
      }, 100);

    } catch {
      setError("خطای سرور");
    }

    setLoading(false);
  };

  // VERIFY OTP
  const verifyOtp = async () => {
    const code = otp.join("");

    if (code.length !== 4) {
      setError("کد تایید کامل نیست");
      return;
    }

    setLoading(true);

    setError("");

    try {
      const res = await fetch(
        "/api/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            phone,
            code,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.error || "کد نامعتبر است"
        );

        setLoading(false);

        return;
      }

      alert("ورود موفق 🎉");

    } catch {
      setError("خطای سرور");
    }

    setLoading(false);
  };

  // OTP CHANGE
  const handleOtpChange = (
    value,
    index
  ) => {

    // فقط عدد
    if (!/^\d*$/.test(value)) return;

    // paste
    if (value.length > 1) {
      const pastedCode = value
        .slice(0, 4)
        .split("");

      const newOtp = [...otp];

      pastedCode.forEach((num, i) => {
        newOtp[i] = num;
      });

      setOtp(newOtp);

      const nextIndex =
        pastedCode.length >= 4
          ? 3
          : pastedCode.length;

      inputsRef.current[nextIndex]?.focus();

      return;
    }

    const updatedOtp = [...otp];

    updatedOtp[index] = value;

    setOtp(updatedOtp);

    // next input
    if (value && index < 3) {
      inputsRef.current[
        index + 1
      ]?.focus();
    }
  };

  // BACKSPACE
  const handleKeyDown = (
    e,
    index
  ) => {

    if (e.key === "Backspace") {

      // اگر خالی بود برو قبلی
      if (!otp[index] && index > 0) {

        inputsRef.current[
          index - 1
        ]?.focus();
      }

      const updatedOtp = [...otp];

      updatedOtp[index] = "";

      setOtp(updatedOtp);
    }
  };

  // PASTE
  const handlePaste = (e) => {

    e.preventDefault();

    const pastedData = e.clipboardData
      .getData("text")
      .trim();

    // فقط عدد
    if (!/^\d+$/.test(pastedData))
      return;

    const pastedCode = pastedData
      .slice(0, 4)
      .split("");

    const newOtp = [...otp];

    pastedCode.forEach(
      (num, index) => {
        newOtp[index] = num;
      }
    );

    setOtp(newOtp);

    const focusIndex =
      pastedCode.length >= 4
        ? 3
        : pastedCode.length;

    inputsRef.current[
      focusIndex
    ]?.focus();
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4 relative overflow-hidden">

      {/* BG BLUR */}
      <div className="absolute -top-30 -left-30 w-72 h-72 bg-[#1348e6]/20 rounded-full blur-3xl"></div>

      <div className="absolute -bottom-30 -right-30 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl"></div>

      {/* CARD */}
      <div className="relative z-10 w-full max-w-md rounded-4xl bg-white border border-blue-100 shadow-2xl p-8">

        {/* LOGO */}
        <div className="flex justify-center mb-6">
          <Logo onlyLogo />
        </div>

        {/* TITLE */}
        <div className="text-center mb-8">

          <h1 className="text-3xl font-black text-gray-800">
            ورود به حساب
          </h1>

          <p className="text-gray-500 mt-3 leading-7 text-sm">
            برای ادامه شماره موبایل خود را وارد کنید
          </p>

        </div>

        {/* STEP 1 */}
        {step === 1 && (

          <div className="space-y-5">

            <div>

              <label className="block mb-2 text-sm text-gray-600">
                شماره موبایل
              </label>

              <input
                type="tel"
                placeholder="09123456789"
                value={phone}
                onChange={(e) =>
                  setPhone(
                    e.target.value
                  )
                }
                className="w-full h-14 rounded-2xl border border-blue-100 bg-blue-50 px-4 text-center text-lg outline-none transition focus:ring-4 focus:ring-blue-100 focus:border-[#1348e6]"
              />

            </div>

            <button
              onClick={sendOtp}
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-[#1348e6] text-white font-bold text-lg shadow-lg shadow-blue-200 transition hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >

              {loading
                ? "در حال ارسال..."
                : "ارسال کد تایید"}

            </button>

          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (

          <div className="space-y-6">

            {/* PHONE */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-center">

              <p className="text-sm text-gray-500 mb-1">
                کد تایید ارسال شد به
              </p>

              <div className="font-bold text-[#1348e6] text-lg">
                {phone}
              </div>

            </div>

            {/* OTP */}
            <div
              className="flex items-center justify-center gap-3"
              dir="ltr"
            >

              {otp.map(
                (digit, index) => (

                  <input
                    key={index}
                    ref={(el) =>
                      (inputsRef.current[
                        index
                      ] = el)
                    }
                    type="text"
                    inputMode="numeric"
                    autoComplete={
                      index === 0
                        ? "one-time-code"
                        : "off"
                    }
                    pattern="\d*"
                    maxLength={1}
                    value={digit}
                    onChange={(e) =>
                      handleOtpChange(
                        e.target.value,
                        index
                      )
                    }
                    onKeyDown={(e) =>
                      handleKeyDown(
                        e,
                        index
                      )
                    }
                    onPaste={handlePaste}
                    className="w-16 h-16 rounded-2xl border border-blue-100 bg-blue-50 text-center text-2xl font-bold outline-none transition focus:border-[#1348e6] focus:ring-4 focus:ring-blue-100"
                  />
                )
              )}

            </div>

            {/* TIMER */}
            <div className="text-center">

              {!canResend ? (

                <p className="text-sm text-gray-500">

                  ارسال مجدد تا{" "}

                  <span className="font-bold text-[#1348e6]">
                    {formatTime()}
                  </span>

                </p>

              ) : (

                <button
                  onClick={sendOtp}
                  className="text-sm font-semibold text-[#1348e6] hover:underline"
                >
                  ارسال مجدد کد
                </button>

              )}

            </div>

            {/* VERIFY */}
            <button
              onClick={verifyOtp}
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-[#1348e6] text-white font-bold text-lg shadow-lg shadow-blue-200 transition hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >

              {loading
                ? "در حال بررسی..."
                : "تایید و ورود"}

            </button>

            {/* CHANGE PHONE */}
            <button
              onClick={() => {

                setStep(1);

                setOtp([
                  "",
                  "",
                  "",
                  "",
                ]);

                setTimer(120);
              }}
              className="w-full text-sm text-gray-500 hover:text-[#1348e6] transition"
            >
              تغییر شماره موبایل
            </button>

          </div>
        )}

        {/* ERROR */}
        {error && (

          <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-center text-sm text-red-600">

            {error}

          </div>
        )}

        {/* FOOTER */}
        <div className="mt-8 text-center text-xs text-gray-400 leading-6">

          ورود شما به معنای پذیرش شرایط و قوانین سایت است

        </div>

      </div>
    </div>
  );
}