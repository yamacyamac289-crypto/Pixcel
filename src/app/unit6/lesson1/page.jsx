import Link from "next/link";

// المصفوفة المحدثة ببيانات الفيديوهات التي أرسلتها
const courses = [
  { id: "1", title: "مقدمة عن الجرافيك ديزاين", videoId: "6EIKkW5H9p4" },
  { id: "2", title: "نظرية الالوان", videoId: "wHCauzqO3kk" },
  { id: "3", title: "عناصر التصميم الجرافيكي", videoId: "120NDS4WrAs" },
  { id: "4", title: "تعلم أساسيات الفوتوشوب", videoId: "WlTsKiVwZAM" },
  { id: "5", title: "تعلم اساسيات الستريتور", videoId: "Fe_oEDD8Kus" },
  { id: "6", title: "تعلم التصميم عبر كانفا", videoId: "YpG4zMi3j3Y" },
  { id: "7", title: "التصميم عبر أفينيتي", videoId: "qZPsh5_Mu4I" },
];

export default function Unit6Page() {
  return (
    <div className="max-w-6xl mx-auto py-10 px-4" dir="rtl">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">الدورات التدريبية المتاحة</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-shadow border border-slate-200">
            {/* عرض صورة مصغرة من يوتيوب تلقائياً */}
            <div className="relative h-48 w-full bg-slate-200">
                <img 
                src={`https://img.youtube.com/vi/${course.videoId}/hqdefault.jpg`} 
                alt={course.title}
                className="w-full h-full object-cover"
                />
            </div>
            
            <div className="p-5 text-right">
              <h2 className="text-xl font-bold text-slate-800 mb-4 h-14 overflow-hidden">
                {course.title}
              </h2>
              
              {/* هذا الزر يرسل الكود والعنوان لصفحة المشغل المنفصلة */}
              <Link 
                href={`/unit6/lesson2?v=${course.videoId}&t=${encodeURIComponent(course.title)}`}
                className="block text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                شاهد الفيديو الآن
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}