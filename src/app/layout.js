import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: " Pixcel ",
  description: "منصة تعليمية إلكترونية لمقرر التصميم الجرافيكي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-sans">
        <header className="bg-blue-900 text-white shadow-md sticky top-0 z-50">
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-black tracking-tighter">منصة Pixcel</Link>
            
            <div className="flex items-center gap-6">
              {/* قائمة الروابط */}
              <div className="hidden md:flex space-x-6 space-x-reverse font-medium">
                <Link href="/" className="hover:text-blue-300 transition">الرئيسية</Link>
                <Link href="/units" className="hover:text-blue-300 transition">الموضوعات</Link>
                <Link href="/unit5/lesson1" className="hover:text-blue-300 transition">الاختبار</Link>
             <Link href="/about" className="hover:text-blue-300 transition">حول المنصة </Link>
              </div>

              {/* زر الدارك مود بكرف صغير */}
              <button 
                id="darkModeToggle"
                className="bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-md text-sm font-bold transition-all active:scale-95"
              >
                🌙 الوضع الليلي
              </button>
            </div>
          </nav>
        </header>

        <main className="grow container mx-auto px-6 py-8">
          {children}
        </main>

        <footer className="bg-slate-900 text-slate-400 py-8 border-t border-white/5 text-center">
          <p className="font-medium text-sm">جميع الحقوق محفوظة &copy; 2026 - كلية التربية النوعية</p>
        </footer>

        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var btn = document.getElementById('darkModeToggle');
                var body = document.body;

                function setMode(isDark) {
                  if (isDark) {
                    body.classList.add('dark');
                    btn.innerHTML = '☀️ الوضع النهاري';
                    localStorage.setItem('theme', 'dark');
                  } else {
                    body.classList.remove('dark');
                    btn.innerHTML = '🌙 الوضع الليلي';
                    localStorage.setItem('theme', 'light');
                  }
                }

                var saved = localStorage.getItem('theme');
                if (saved === 'dark') {
                  setMode(true);
                } else {
                  setMode(false);
                }

                btn.addEventListener('click', function() {
                  var isDark = body.classList.contains('dark');
                  setMode(!isDark);
                });
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}