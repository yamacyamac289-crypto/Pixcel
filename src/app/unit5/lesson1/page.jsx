"use client";
import { useState } from "react";

// ------------------------- بيانات الاختبار (نفس السابق) -------------------------
const quizQuestions = [
  { id: 1, question: "ما هو النظام اللوني المستخدم في شاشات العرض الرقمية؟", options: ["CMYK", "RGB", "Grayscale", "Pantone"], answer: "RGB" },
  { id: 2, question: "أي برنامج مما يلي يفضل استخدامه لتصميم الشعارات (Logo Design)؟", options: ["Photoshop", "InDesign", "Illustrator", "Premiere"], answer: "Illustrator" },
  { id: 3, question: "ما هو الاختصار التقني لتجربة المستخدم؟", options: ["UI", "UX", "IX", "AX"], answer: "UX" },
  { id: 4, question: "أي لون من الألوان التالية يعتبر من الألوان الأساسية؟", options: ["الأخضر", "الأرجواني", "الأحمر", "البرتقالي"], answer: "الأحمر" },
  { id: 5, question: "ما هي دقة الوضوح (DPI) المناسبة لملفات الطباعة الورقية؟", options: ["72 DPI", "150 DPI", "300 DPI", "600 DPI"], answer: "300 DPI" },
  { id: 6, question: "ما هو البرنامج المستخدم لتنسيق الكتب والمجلات المكونة من صفحات كثيرة؟", options: ["InDesign", "Photoshop", "PowerPoint", "Illustrator"], answer: "InDesign" },
  { id: 7, question: "ما المقصود بمصطلح 'Typography' في التصميم؟", options: ["فن التصوير", "فن تنسيق الخطوط", "تعديل الألوان", "الرسم الرقمي"], answer: "فن تنسيق الخطوط" },
  { id: 8, question: "أي من هذه الصيغ تدعم الصور الشفافة (بدون خلفية)؟", options: ["JPEG", "PNG", "BMP", "TIFF"], answer: "PNG" },
  { id: 9, question: "ما هو العنصر الذي يعطي شعوراً بالاستقرار والهدوء في التصميم؟", options: ["الخط المنحني", "الخط المائل", "الخط الأفقي", "الخط المتعرج"], answer: "الخط الأفقي" },
  { id: 10, question: "في نظرية الألوان، ماذا يسمى اللون الناتج عن خلط لونين أساسيين؟", options: ["لون أساسي", "لون ثانوي", "لون محايد", "لون دافئ"], answer: "لون ثانوي" },
  { id: 11, question: "ما هو 'الظلال' (Drop Shadow) في التصميم؟", options: ["نوع من الخطوط", "تأثير يعطي عمقاً للعنصر", "أداة للقص", "نظام ألوان"], answer: "تأثير يعطي عمقاً للعنصر" },
  { id: 12, question: "ما هو الاختصار المستخدم لنسخ عنصر في معظم برامج التصميم؟", options: ["Ctrl + V", "Ctrl + X", "Ctrl + C", "Ctrl + Z"], answer: "Ctrl + C" },
  { id: 13, question: "ما هي المساحة البيضاء (White Space) في التصميم؟", options: ["مساحة فارغة مخصصة للراحة البصرية", "مساحة بها خطأ في التلوين", "لون الخلفية فقط", "الجزء الذي يتم قصه"], answer: "مساحة فارغة مخصصة للراحة البصرية" },
  { id: 14, question: "ما هو المصطلح الذي يعبر عن 'توازن العناصر' في التصميم؟", options: ["Contrast", "Balance", "Hierarchy", "Unity"], answer: "Balance" },
  { id: 15, question: "أي مما يلي يعتبر من الألوان الباردة؟", options: ["الأحمر", "الأصفر", "الأزرق", "البرتقالي"], answer: "الأزرق" },
  { id: 16, question: "ما هي أداة 'Pen Tool' في فوتوشوب وإليستريتور؟", options: ["أداة للكتابة", "أداة لرسم المسارات بدقة", "أداة لمسح الصور", "أداة لتغيير الحجم"], answer: "أداة لرسم المسارات بدقة" },
  { id: 17, question: "ماذا يعني مصطلح 'Opacity'؟", options: ["درجة تباين الألوان", "درجة شفافية العنصر", "حجم الخط", "نوع الملف"], answer: "درجة شفافية العنصر" },
  { id: 18, question: "أي نظام ألوان يعتمد على الضوء؟", options: ["CMYK", "Pantone", "RGB", "RYB"], answer: "RGB" },
  { id: 19, question: "ما هو الغرض من 'التغذية البصرية' للمصمم؟", options: ["تطوير الذوق والأفكار", "شراء أجهزة جديدة", "تعلم البرمجة", "حفظ الأكواد"], answer: "تطوير الذوق والأفكار" },
  { id: 20, question: "ما معنى 'Branding'؟", options: ["رسم الشخصيات", "بناء الهوية البصرية للشركات", "تعديل الفيديوهات", "تصميم المواقع"], answer: "بناء الهوية البصرية للشركات" },
  { id: 21, question: "ما هو الاختصار التقني لـ 'واجهة المستخدم'؟", options: ["UX", "UI", "API", "HTML"], answer: "UI" },
  { id: 22, question: "أي لاحقة ملف تعني أن الملف 'Vector'؟", options: [".jpg", ".png", ".ai", ".gif"], answer: ".ai" },
  { id: 23, question: "ما هي أداة 'Eyedropper' التي تستخدم لاختيار لون معين من صورة؟", options: ["Eyedropper", "Brush", "Eraser", "Zoom"], answer: "Eyedropper" },
  { id: 24, question: "ماذا يحدث عند تكبير صورة من نوع Raster بشكل كبير؟", options: ["تتحسن جودتها", "تظهر البكسلات وتفقد الجودة", "لا يتغير شيء", "يتغير لونها"], answer: "تظهر البكسلات وتفقد الجودة" },
  { id: 25, question: "ما هو 'التسلسل الهرمي البصري' (Hierarchy)؟", options: ["ترتيب العناصر حسب الأهمية", "تغيير نوع الخط", "وضع الصور فوق بعضها", "استخدام ألوان كثيرة"], answer: "ترتيب العناصر حسب الأهمية" },
  { id: 26, question: "أي من الألوان التالية يعتبر لوناً محايداً؟", options: ["الأحمر", "الأزرق", "الرمادي", "الأخضر"], answer: "الرمادي" },
  { id: 27, question: "ما هو البرنامج الأشهر لتعديل ومعالجة الصور الفوتوغرافية؟", options: ["Flash", "InDesign", "Photoshop", "Excel"], answer: "Photoshop" },
  { id: 28, question: "ما هي أداة 'Crop'؟", options: ["أداة للتلوين", "أداة لقص أجزاء من الصورة", "أداة للرسم", "أداة لإضافة نص"], answer: "أداة لقص أجزاء من الصورة" },
  { id: 29, question: "ما هو المصطلح الذي يصف ملمس السطح في التصميم؟", options: ["Color", "Texture", "Shape", "Line"], answer: "Texture" },
  { id: 30, question: "ما هو الهدف الأساسي من التصميم الجرافيكي؟", options: ["التسلية فقط", "إيصال رسالة أو معلومة بصرية", "إضاعة الوقت", "استهلاك الحبر"], answer: "إيصال رسالة أو معلومة بصرية" },
];

// ------------------------- الأنشطة التعليمية التفاعلية (الجديدة) -------------------------

// 1. نشاط "وصل" (مطابقة الأزواج)
const matchPairs = [
  { term: "RGB", definition: "نظام ألوان ضوئي (أحمر، أخضر، أزرق) يستخدم في الشاشات." },
  { term: "CMYK", definition: "نظام ألوان للطباعة (سماوي، أرجواني، أصفر، أسود)." },
  { term: "UI", definition: "واجهة المستخدم – كل ما يراه ويتفاعل معه المستخدم." },
  { term: "UX", definition: "تجربة المستخدم – شعور المستخدم أثناء الاستخدام." },
  { term: "Vector", definition: "رسومات متجهة تعتمد على المعادلات الرياضية – تتكبير دون فقدان الجودة." },
];

// 2. نشاط "اختر" (أسئلة اختيار من متعدد عن الألوان)
const multipleChoiceQuestions = [
  {
    text: "ما هي الألوان الأساسية في نظام RGB؟",
    options: ["أحمر، أصفر، أزرق", "أحمر، أخضر، أزرق", "سماوي، أرجواني، أصفر", "أحمر، أخضر، بنفسجي"],
    correct: "أحمر، أخضر، أزرق",
  },
  {
    text: "ما هو اللون المكمل للون الأحمر في عجلة الألوان؟",
    options: ["الأصفر", "الأخضر", "الأزرق", "السماوي"],
    correct: "الأخضر",
  },
  {
    text: "أي من هذه الأنظمة يمثل الألوان المتجاورة (المتشابهة)؟",
    options: ["ألوان متقابلة في العجلة", "ألوان متجاورة بزاوية 30-60 درجة", "ثلاثة ألوان متساوية البعد", "لونان فقط"],
    correct: "ألوان متجاورة بزاوية 30-60 درجة",
  },
];

// 3. نشاط صح/خطأ (مع شرح)
const trueFalseQuestions = [
  { text: "الألوان المتكاملة (المتممة) هي ألوان متقابلة في عجلة الألوان.", isTrue: true, explanation: "صحيح، مثل الأحمر والأخضر، الأصفر والبنفسجي." },
  { text: "النظام اللوني الثلاثي (Triadic) يتكون من لونين متقابلين.", isTrue: false, explanation: "النظام الثلاثي يتكون من ثلاثة ألوان متساوية البعد على العجلة (مثل الأحمر، الأصفر، الأزرق)." },
  { text: "نظام الألوان الأحادي (Monochromatic) يستخدم درجة لون واحدة فقط مع تدرجاتها.", isTrue: true, explanation: "نعم، يعتمد على لون أساسي واحد وظلاله ودرجاته." },
];

// 4. نشاط صور لأنظمة الألوان (يختار المستخدم اسم النظام المناسب للصورة)
const colorSystems = [
  { name: "ثلاثي (Triadic)", colors: ["#FF0000", "#00FF00", "#0000FF"], description: "ثلاثة ألوان متساوية البعد على العجلة" },
  { name: "مكمل (Complementary)", colors: ["#FF0000", "#00FF00"], description: "لونان متقابلان على العجلة" },
  { name: "متجاور (Analogous)", colors: ["#FF9800", "#FFEB3B", "#4CAF50"], description: "ألوان متجاورة على العجلة" },
  { name: "أحادي (Monochromatic)", colors: ["#1E3A8A", "#3B82F6", "#93C5FD"], description: "تدرجات من لون واحد" },
];

// ------------------------- مكون الأنشطة الرئيسي -------------------------
function InteractiveActivities() {
  // ---- نشاط الوصل ----
  const [matchAnswers, setMatchAnswers] = useState({});
  const [matchSubmitted, setMatchSubmitted] = useState(false);
  const handleMatchSelect = (term, def) => {
    if (matchSubmitted) return;
    setMatchAnswers({ ...matchAnswers, [term]: def });
  };
  const matchScore = () => {
    let correct = 0;
    for (const pair of matchPairs) {
      if (matchAnswers[pair.term] === pair.definition) correct++;
    }
    return correct;
  };
  const resetMatch = () => {
    setMatchAnswers({});
    setMatchSubmitted(false);
  };

  // ---- نشاط الاختيار من متعدد ----
  const [mcAnswers, setMcAnswers] = useState({});
  const [mcSubmitted, setMcSubmitted] = useState(false);
  const handleMcSelect = (idx, selected) => {
    if (mcSubmitted) return;
    setMcAnswers({ ...mcAnswers, [idx]: selected });
  };
  const mcScore = () => {
    let correct = 0;
    multipleChoiceQuestions.forEach((q, idx) => {
      if (mcAnswers[idx] === q.correct) correct++;
    });
    return correct;
  };
  const resetMc = () => {
    setMcAnswers({});
    setMcSubmitted(false);
  };

  // ---- نشاط صح/خطأ ----
  const [tfAnswers, setTfAnswers] = useState({});
  const [tfSubmitted, setTfSubmitted] = useState(false);
  const handleTfAnswer = (idx, val) => {
    if (tfSubmitted) return;
    setTfAnswers({ ...tfAnswers, [idx]: val });
  };
  const tfScore = () => {
    let correct = 0;
    trueFalseQuestions.forEach((q, idx) => {
      if (tfAnswers[idx] === q.isTrue) correct++;
    });
    return correct;
  };
  const resetTf = () => {
    setTfAnswers({});
    setTfSubmitted(false);
  };

  // ---- نشاط صور أنظمة الألوان ----
  const [currentSystemIndex, setCurrentSystemIndex] = useState(0);
  const [selectedSystemName, setSelectedSystemName] = useState("");
  const [colorSystemFeedback, setColorSystemFeedback] = useState(null);
  const checkSystemAnswer = () => {
    const isCorrect = selectedSystemName === colorSystems[currentSystemIndex].name;
    setColorSystemFeedback(isCorrect);
  };
  const nextSystem = () => {
    setCurrentSystemIndex((prev) => (prev + 1) % colorSystems.length);
    setSelectedSystemName("");
    setColorSystemFeedback(null);
  };

  return (
    <div className="space-y-12">
      {/* 1. نشاط الوصل */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">🔗 وصل المصطلح بتعريفه</h3>
        <div className="space-y-5">
          {matchPairs.map((pair, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="font-bold text-slate-800 w-32">{pair.term}</span>
              <select
                value={matchAnswers[pair.term] || ""}
                onChange={(e) => handleMatchSelect(pair.term, e.target.value)}
                disabled={matchSubmitted}
                className="flex-1 p-2 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-blue-300"
              >
                <option value="">-- اختر التعريف --</option>
                {matchPairs.map((p, i) => (
                  <option key={i} value={p.definition}>{p.definition}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
        {!matchSubmitted ? (
          <button onClick={() => setMatchSubmitted(true)} className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-xl font-bold hover:bg-blue-700">تصحيح</button>
        ) : (
          <div className="mt-6">
            <p className="text-lg font-bold">نتيجتك: {matchScore()} / {matchPairs.length}</p>
            <button onClick={resetMatch} className="mt-3 bg-slate-200 text-slate-800 px-5 py-2 rounded-xl font-bold hover:bg-slate-300">إعادة المحاولة</button>
          </div>
        )}
      </div>

      {/* 2. نشاط اختر (اختيار من متعدد) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">✅❓ اختر الإجابة الصحيحة</h3>
        <div className="space-y-6">
          {multipleChoiceQuestions.map((q, idx) => (
            <div key={idx} className="border-b pb-4 last:border-0">
              <p className="font-semibold mb-2">{q.text}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => (
                  <label key={optIdx} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50">
                    <input
                      type="radio"
                      name={`mc-${idx}`}
                      value={opt}
                      checked={mcAnswers[idx] === opt}
                      onChange={() => handleMcSelect(idx, opt)}
                      disabled={mcSubmitted}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
              {mcSubmitted && mcAnswers[idx] && (
                <p className={`text-sm mt-2 ${mcAnswers[idx] === q.correct ? 'text-green-600' : 'text-red-600'}`}>
                  {mcAnswers[idx] === q.correct ? "✓ صحيح" : `✗ خطأ، الإجابة الصحيحة: ${q.correct}`}
                </p>
              )}
            </div>
          ))}
        </div>
        {!mcSubmitted ? (
          <button onClick={() => setMcSubmitted(true)} className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-xl font-bold hover:bg-blue-700">تصحيح</button>
        ) : (
          <div className="mt-6">
            <p className="text-lg font-bold">نتيجتك: {mcScore()} / {multipleChoiceQuestions.length}</p>
            <button onClick={resetMc} className="mt-3 bg-slate-200 text-slate-800 px-5 py-2 rounded-xl font-bold hover:bg-slate-300">إعادة المحاولة</button>
          </div>
        )}
      </div>

      {/* 3. نشاط صح/خطأ */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">✅❌ صح أم خطأ؟</h3>
        <div className="space-y-5">
          {trueFalseQuestions.map((q, idx) => (
            <div key={idx} className="border-b pb-3">
              <p className="font-semibold mb-2">{q.text}</p>
              <div className="flex gap-4">
                <button onClick={() => handleTfAnswer(idx, true)} className={`px-4 py-1 rounded-full ${tfAnswers[idx] === true ? 'bg-green-600 text-white' : 'bg-slate-100'}`}>صح</button>
                <button onClick={() => handleTfAnswer(idx, false)} className={`px-4 py-1 rounded-full ${tfAnswers[idx] === false ? 'bg-red-600 text-white' : 'bg-slate-100'}`}>خطأ</button>
              </div>
              {tfSubmitted && tfAnswers[idx] !== undefined && (
                <p className={`text-sm mt-2 ${tfAnswers[idx] === q.isTrue ? 'text-green-600' : 'text-red-600'}`}>
                  {tfAnswers[idx] === q.isTrue ? "✓ صحيح" : `✗ خطأ: ${q.explanation}`}
                </p>
              )}
            </div>
          ))}
        </div>
        {!tfSubmitted ? (
          <button onClick={() => setTfSubmitted(true)} className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-xl font-bold hover:bg-blue-700">تصحيح</button>
        ) : (
          <div className="mt-6">
            <p className="text-lg font-bold">نتيجتك: {tfScore()} / {trueFalseQuestions.length}</p>
            <button onClick={resetTf} className="mt-3 bg-slate-200 text-slate-800 px-5 py-2 rounded-xl font-bold hover:bg-slate-300">إعادة المحاولة</button>
          </div>
        )}
      </div>

      {/* 4. نشاط صور لأنظمة الألوان */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">🎨 تعرف على نظام الألوان من الصورة</h3>
        <div className="text-center">
          <div className="flex justify-center gap-4 my-6 flex-wrap">
            {colorSystems[currentSystemIndex].colors.map((color, i) => (
              <div
                key={i}
                className="w-24 h-24 rounded-2xl shadow-md border-2 border-white"
                style={{ backgroundColor: color }}
              ></div>
            ))}
          </div>
          <p className="text-slate-600 mb-3">{colorSystems[currentSystemIndex].description}</p>
          <select
            value={selectedSystemName}
            onChange={(e) => setSelectedSystemName(e.target.value)}
            className="border p-2 rounded-xl w-full max-w-xs mx-auto mb-4"
          >
            <option value="">-- اختر اسم النظام --</option>
            {colorSystems.map((sys, i) => (
              <option key={i} value={sys.name}>{sys.name}</option>
            ))}
          </select>
          <div className="flex gap-3 justify-center">
            <button onClick={checkSystemAnswer} className="bg-blue-600 text-white px-5 py-2 rounded-xl font-bold hover:bg-blue-700">تحقق</button>
            <button onClick={nextSystem} className="bg-slate-200 text-slate-800 px-5 py-2 rounded-xl font-bold hover:bg-slate-300">نظام آخر ➡️</button>
          </div>
          {colorSystemFeedback !== null && (
            <p className={`mt-4 text-lg font-bold ${colorSystemFeedback ? 'text-green-600' : 'text-red-600'}`}>
              {colorSystemFeedback ? "✓ إجابة صحيحة!" : `✗ خطأ، النظام الصحيح هو ${colorSystems[currentSystemIndex].name}`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ------------------------- المكون الرئيسي (تبويب الاختبار + الأنشطة) -------------------------
export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showReview, setShowReview] = useState(false);
  const [activeTab, setActiveTab] = useState("quiz");

  const handleAnswer = (selected) => {
    setUserAnswers([...userAnswers, selected]);
    if (selected === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }
    const next = currentQuestion + 1;
    if (next < quizQuestions.length) {
      setCurrentQuestion(next);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setUserAnswers([]);
    setShowReview(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4" dir="rtl">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        {/* أزرار التبويب */}
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab("quiz")}
            className={`flex-1 py-4 text-center font-bold text-lg transition ${
              activeTab === "quiz"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/30"
                : "text-slate-500 hover:text-blue-500"
            }`}
          >
            📝 الاختبار التفاعلي
          </button>
          <button
            onClick={() => setActiveTab("activities")}
            className={`flex-1 py-4 text-center font-bold text-lg transition ${
              activeTab === "activities"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/30"
                : "text-slate-500 hover:text-blue-500"
            }`}
          >
            🎮 أنشطة تعليمية
          </button>
        </div>

        <div className="p-6 md:p-8">
          {activeTab === "quiz" ? (
            /* الاختبار (نفس الكود القديم) */
            <>
              {showScore && !showReview ? (
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-blue-900 mb-4">انتهى الاختبار! 🎉</h2>
                  <p className="text-xl mb-6">لقد حصلت على <span className="text-blue-600 font-bold">{score}</span> من {quizQuestions.length}</p>
                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <button onClick={restartQuiz} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700">إعادة المحاولة 🔄</button>
                    <button onClick={() => setShowReview(true)} className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700">كشف الإجابات ✅</button>
                  </div>
                </div>
              ) : showReview ? (
                <div>
                  <h2 className="text-2xl font-bold text-blue-900 mb-6 border-b pb-4">مراجعة الإجابات</h2>
                  <div className="space-y-6 max-h-[60vh] overflow-y-auto pl-2">
                    {quizQuestions.map((q, i) => (
                      <div key={i} className={`p-4 rounded-xl border-2 ${userAnswers[i] === q.answer ? 'border-green-100 bg-green-50' : 'border-red-100 bg-red-50'}`}>
                        <p className="font-bold text-slate-800 mb-2">{i+1}. {q.question}</p>
                        <p className="text-sm">إجابتك: <span className={userAnswers[i] === q.answer ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>{userAnswers[i]}</span></p>
                        {userAnswers[i] !== q.answer && <p className="text-sm text-green-600">الإجابة الصحيحة: <b>{q.answer}</b></p>}
                      </div>
                    ))}
                  </div>
                  <button onClick={restartQuiz} className="w-full mt-8 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700">إعادة الاختبار من جديد</button>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between items-center mb-8 border-b pb-4">
                    <span className="text-blue-600 font-bold text-lg">السؤال {currentQuestion+1} / {quizQuestions.length}</span>
                    <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${((currentQuestion+1)/quizQuestions.length)*100}%` }}></div>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-8 leading-relaxed">{quizQuestions[currentQuestion].question}</h2>
                  <div className="grid grid-cols-1 gap-4">
                    {quizQuestions[currentQuestion].options.map((opt, i) => (
                      <button key={i} onClick={() => handleAnswer(opt)} className="w-full text-right p-5 rounded-2xl border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all font-semibold text-slate-700 shadow-sm">{opt}</button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <InteractiveActivities />
          )}
        </div>
      </div>
    </div>
  );
}