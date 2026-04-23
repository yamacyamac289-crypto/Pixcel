"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

// المكون المسؤول عن عرض الفيديو
function VideoPlayer() {
  const searchParams = useSearchParams();
  const vId = searchParams.get("v"); // كود الفيديو من اليوتيوب
  const title = searchParams.get("t"); // عنوان الفيديو

  return (
    <div className="max-w-5xl mx-auto p-6" dir="rtl">
      <Link href="/unit6" className="text-blue-600 font-bold mb-6 inline-block hover:underline">
        &rarr; العودة للدروس
      </Link>
      
      <h1 className="text-3xl font-bold mb-6 text-slate-800">{title}</h1>
      
      <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl bg-black">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${vId}?autoplay=1`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

// الصفحة الأساسية
export default function LessonTwoPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">جاري تحميل المشغل...</div>}>
      <VideoPlayer />
    </Suspense>
  );
}