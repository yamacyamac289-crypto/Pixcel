import Link from "next/link";

export default function Unit1IntroPage() {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10 text-center">
      <h1 className="text-4xl font-bold text-indigo-900 mb-6">الموضوع الأول: تاريخ الجرافيك</h1>
      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
        في هذه الوحدة سنتعرف على أقدم أشكال التواصل البصري، من رسومات الكهوف وحتى العصر الرقمي وأدوات التصميم الحديثة.
           <div className="w-full max-w-2xl shadow-lg rounded-lg overflow-hidden border border-slate-200"> 
        <img 
          src="/تاريخ الجرافيك 1.png" 
          className="w-full h-auto object-cover"
        />
      </div>
      </p>
      <Link href="/unit1/lesson1" className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition">
        بدء الدرس الأول
      </Link>
    </div>
  );
}