import Link from "next/link";

const units = [
  { 
    id: 1, 
    title: "الموضوع الأول: تاريخ الجرافيك", 
    path: "/unit1", 
    color: "bg-indigo-500",
    image: "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?q=80&w=500&auto=format&fit=crop"
  },
  { 
    id: 2, 
    title: "الموضوع الثاني: مبادئ التصميم", 
    path: "/unit2/lesson1", 
    color: "bg-emerald-500",
    image: "/R.png"
  },
  { 
    id: 3, 
    title: "الموضوع الثالث: نظرية الألوان", 
    path: "/unit3/lesson1", 
    color: "bg-amber-500",
    image: "/10_complementaryColorCombinations.png.325e1e31b3fa59f925c90eabf2633f50.png"
  },
  { 
    id: 4, 
    title: "الموضوع الرابع: تطبيقات عملية على التصميم", 
    path: "/unit4/lesson1", 
    color: "bg-rose-500",
    image: "/90a4c798515515.5ede4dc57c782.png"
  },
  { 
    id: 5, 
    title: "اختبارات", 
    path: "/unit5/lesson1", 
    color: "bg-cyan-500",
    image: "/diagram-document-with-clock-clock-it_1230457-30107.avif"
  },
  { 
    id: 6, 
    title: "دورات عامة", 
    path: "/unit6/lesson1", 
    color: "bg-violet-500",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=500&auto=format&fit=crop"
  },
];

export default function UnitsPage() {
  return (
    <div className="space-y-8 py-10 px-4" dir="rtl">
      <h1 className="text-4xl font-bold text-slate-800 text-center mb-10">قائمة الموضوعات</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {units.map((unit) => (
          <div key={unit.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 h-full flex flex-col">
            
            {/* 1. الصورة في الأعلى مع كرف بسيط */}
            <div className="h-48 overflow-hidden">
              <img 
                src={unit.image} 
                alt={unit.title} 
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* الشريط الملون تحت الصورة */}
            <div className={`h-1.5 ${unit.color}`}></div>

            <div className="p-6 flex flex-col grow">
              {/* 2. اسم اليونت في المنتصف */}
              <h2 className="text-xl font-bold text-slate-700 mb-6 grow">
                {unit.title}
              </h2>

              {/* 3. زر الدخول في الأسفل بكرف صغير */}
              <Link 
                href={unit.path} 
                className="block w-full text-center bg-blue-600 text-white py-3 rounded-md font-bold hover:bg-blue-700 transition-colors shadow-sm active:scale-95"
              >
                دخول إلى الوحدة
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}