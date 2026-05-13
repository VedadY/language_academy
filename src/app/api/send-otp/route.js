import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { phone } = await req.json();

    if (!/^09\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: "شماره موبایل نامعتبر است" },
        { status: 400 }
      );
    }

    const res = await fetch(
      `https://console.melipayamak.com/api/send/otp/${process.env.MELIPAYAMAK_OTP_TOKEN}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: phone,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok || !data.code) {
      return NextResponse.json(
        { error: data.status || "ارسال پیامک ناموفق بود" },
        { status: 500 }
      );
    }

    global.otpStore = global.otpStore || {};
    global.otpStore[phone] = {
      code: data.code,
      expires: Date.now() + 2 * 60 * 1000,
    };

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: "خطای سرور" },
      { status: 500 }
    );
  }
}
