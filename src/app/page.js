import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 px-4">
      <h1 className="text-5xl font-extrabold text-blue-900 leading-tight">
        نظرة تاريخية على الجرافيك ومبادئ التصميم 
      </h1>
      
      <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
        أهلاً بك في منصة Pixcel. لتعلم التصميم الجرافيكي، وتعلم المبادئ الأساسية ونظرية الألوان التي تشكل عالمنا البصري.
      </p>

      {/* جرب استخدام رابط مباشر من الإنترنت الآن للتأكد أن الكود سليم */}
      <div className="w-full max-w-2xl shadow-lg rounded-lg overflow-hidden border border-slate-200"> 
        <img 
          src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop" 
          alt="Graphic Design"
          className="w-full h-auto object-cover"
        />
      </div>

      <Link href="/units" className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-1">
        ابدأ التعلم الآن
      </Link>
    </div>
  );
}