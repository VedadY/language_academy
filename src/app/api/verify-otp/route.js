
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { phone, code } = await req.json();

    // اعتبارسنجی ورودی
    if (!/^09\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: "شماره موبایل نامعتبر است" },
        { status: 400 }
      );
    }

    if (!code || !/^\d{4,6}$/.test(code)) {
      return NextResponse.json(
        { error: "کد وارد شده نامعتبر است" },
        { status: 400 }
      );
    }

    // چک وجود OTP
    const record = global.otpStore?.[phone];

    if (!record) {
      return NextResponse.json(
        { error: "کدی برای این شماره ارسال نشده" },
        { status: 400 }
      );
    }

    // چک انقضا
    if (Date.now() > record.expires) {
      delete global.otpStore[phone];
      return NextResponse.json(
        { error: "کد منقضی شده است" },
        { status: 400 }
      );
    }

    // چک تطابق کد
    if (record.code !== code) {
      return NextResponse.json(
        { error: "کد وارد شده اشتباه است" },
        { status: 400 }
      );
    }

    // موفق 🎉
    delete global.otpStore[phone]; // مصرف یک‌باره

    return NextResponse.json({
      success: true,
      message: "احراز هویت با موفقیت انجام شد",
    });
  } catch (err) {
    return NextResponse.json(
      { error: "خطای سرور" },
      { status: 500 }
    );
  }
}
