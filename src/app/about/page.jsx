export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden mt-10">
      <div className="bg-blue-900 px-8 py-6">
        <h1 className="text-3xl font-bold text-white">بيانات المنصة </h1>
      </div>
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between border-b pb-4">
          <span className="text-lg font-semibold text-slate-500">اسم الطالبة</span>
          <span className="text-xl font-bold text-slate-800">سلسبيل نعيم عبد الوهاب </span>
        </div>
        <div className="flex items-center justify-between border-b pb-4">
          <span className="text-lg font-semibold text-slate-500">الفرقة</span>
          <span className="text-xl font-bold text-slate-800">الثالثة </span>
        </div>
        <div className="flex items-center justify-between border-b pb-4">
          <span className="text-lg font-semibold text-slate-500">التخصص</span>
          <span className="text-xl font-bold text-slate-800">معلم خاص </span>
        </div>
        <div className="flex items-center justify-between pb-4">
          <span className="text-lg font-semibold text-slate-500">اسم المشروع</span>
          <span className="text-xl font-bold text-blue-600">نظرة تاريخية على الجرافيك ومبادئ التصميم </span>
        </div>
      </div>
    </div>
  );
}