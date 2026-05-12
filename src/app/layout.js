import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "آکادمی زبان | آموزش حرفه‌ای زبان",
  description: "دوره‌های تخصصی آموزش زبان با متد مدرن و پشتیبانی حرفه‌ای",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-blue-50">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer/>
      </body>
    </html>
  );
}
