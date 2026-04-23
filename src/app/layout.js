import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "نظرة تاريخية على الجرافيك ومبادئ التصميم",
  description: "منصة تعليمية إلكترونية لمقرر التصميم الجرافيكي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <header className="bg-blue-900 text-white shadow-md sticky top-0 z-10">
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold">منصة Pixcel</Link>
            <div className="space-x-6 space-x-reverse font-medium">
              <Link href="/" className="hover:text-blue-300 transition">الرئيسية</Link>
              <Link href="/units" className="hover:text-blue-300 transition">الوحدات الدراسية</Link>
              <Link href="/about" className="hover:text-blue-300 transition">حول المنصة</Link>
            </div>
          </nav>
        </header>
        <main className="grow container mx-auto px-6 py-8">
          {children}
        </main>
        <footer className="bg-slate-900 text-slate-400 py-6 text-center">
          <p>جميع الحقوق محفوظة &copy; 2026 - كلية التربية النوعية</p>
        </footer>
      </body>
    </html>
  );
}