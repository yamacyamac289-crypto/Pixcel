"use client";
import { useState } from "react";

// ------------------------- بيانات الاختبار (30 سؤال مع الإجابات) -------------------------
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

// ------------------------- الأنشطة التعليمية الجديدة -------------------------

// لعبة 1: بازل ترتيب كلمات
const wordPuzzle = {
  question: "رتب الكلمات لتكوين جملة صحيحة عن التصميم الجرافيكي:",
  words: ["هو", "فن", "التواصل", "البصري", "التصميم", "الجرافيكي", "لحل", "المشكلات"],
  correct: "التصميم الجرافيكي هو فن التواصل البصري لحل المشكلات",
};

// لعبة 2: لعبة الذاكرة (مطابقة المصطلحات مع التعريفات)
const memoryCards = [
  { id: 1, type: "term", text: "RGB" },
  { id: 2, type: "term", text: "CMYK" },
  { id: 3, type: "term", text: "UI" },
  { id: 4, type: "term", text: "UX" },
  { id: 5, type: "term", text: "Vector" },
  { id: 6, type: "definition", text: "نظام ألوان الشاشات" },
  { id: 7, type: "definition", text: "نظام ألوان الطباعة" },
  { id: 8, type: "definition", text: "واجهة المستخدم" },
  { id: 9, type: "definition", text: "تجربة المستخدم" },
  { id: 10, type: "definition", text: "رسوم متجهة لا تتأثر بالتكبير" },
];

// لعبة 3: تصنيف البرامج
const programs = ["Photoshop", "Illustrator", "InDesign", "Premiere"];
const categories = [
  { id: "vector", name: "برامج الرسوم المتجهة", correct: ["Illustrator"] },
  { id: "raster", name: "برامج تحرير الصور", correct: ["Photoshop"] },
  { id: "layout", name: "برامج التنسيق والنشر", correct: ["InDesign"] },
  { id: "video", name: "برامج تحرير الفيديو", correct: ["Premiere"] },
];

// ------------------------- مكون الأنشطة الجديد -------------------------
function InteractiveActivities() {
  // ---- بازل ترتيب الكلمات ----
  const [orderedWords, setOrderedWords] = useState([]);
  const [puzzleFeedback, setPuzzleFeedback] = useState(null);

  const availableWords = wordPuzzle.words.filter(
    (w) => !orderedWords.includes(w)
  );

  const addWord = (word) => {
    if (puzzleFeedback) return;
    setOrderedWords([...orderedWords, word]);
  };
  const removeLast = () => {
    if (puzzleFeedback) return;
    setOrderedWords(orderedWords.slice(0, -1));
  };
  const checkPuzzle = () => {
    const userSentence = orderedWords.join(" ");
    setPuzzleFeedback(userSentence === wordPuzzle.correct);
  };
  const resetPuzzle = () => {
    setOrderedWords([]);
    setPuzzleFeedback(null);
  };

  // ---- لعبة الذاكرة ----
  const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);
  const [memoryGrid, setMemoryGrid] = useState(shuffle([...memoryCards]));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  const handleFlip = (card) => {
    if (flipped.length === 2 || matched.includes(card.id) || flipped.includes(card.id)) return;
    const newFlipped = [...flipped, card.id];
    setFlipped(newFlipped);
    if (newFlipped.length === 2) {
      const first = memoryCards.find((c) => c.id === newFlipped[0]);
      const second = memoryCards.find((c) => c.id === newFlipped[1]);
      const matchMap = {
        "RGB": "نظام ألوان الشاشات",
        "CMYK": "نظام ألوان الطباعة",
        "UI": "واجهة المستخدم",
        "UX": "تجربة المستخدم",
        "Vector": "رسوم متجهة لا تتأثر بالتكبير",
      };
      const isMatch =
        (first.type === "term" && second.type === "definition" && matchMap[first.text] === second.text) ||
        (first.type === "definition" && second.type === "term" && matchMap[second.text] === first.text);
      if (isMatch) {
        setMatched([...matched, first.id, second.id]);
      }
      setTimeout(() => setFlipped([]), 800);
    }
  };

  const resetMemory = () => {
    setMemoryGrid(shuffle([...memoryCards]));
    setFlipped([]);
    setMatched([]);
  };

  // ---- تصنيف البرامج ----
  const [assigned, setAssigned] = useState({});
  const [classifySubmitted, setClassifySubmitted] = useState(false);

  const handleDrop = (program, categoryId) => {
    if (classifySubmitted) return;
    setAssigned({ ...assigned, [program]: categoryId });
  };

  const checkClassification = () => setClassifySubmitted(true);
  const resetClassification = () => {
    setAssigned({});
    setClassifySubmitted(false);
  };

  const unassignedPrograms = programs.filter((p) => !assigned[p]);

  return (
    <div className="space-y-12">
      {/* 1. بازل ترتيب الكلمات */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-xl font-bold text-blue-900 mb-4">🧩 بازل ترتيب الكلمات</h3>
        <p className="mb-4 text-slate-700">{wordPuzzle.question}</p>
        <div className="mb-4 p-4 border-2 border-dashed border-slate-300 rounded-xl min-h-[60px] flex flex-wrap gap-2 items-center">
          {orderedWords.length === 0 && (
            <span className="text-slate-400">اضغط على الكلمات بالترتيب الصحيح...</span>
          )}
          {orderedWords.map((w, i) => (
            <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
              {w}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {availableWords.map((word) => (
            <button
              key={word}
              onClick={() => addWord(word)}
              disabled={!!puzzleFeedback}
              className="bg-slate-100 px-4 py-2 rounded-full hover:bg-blue-50 transition"
            >
              {word}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <button
            onClick={checkPuzzle}
            disabled={orderedWords.length < wordPuzzle.words.length || puzzleFeedback !== null}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl font-bold disabled:opacity-50"
          >
            تحقق
          </button>
          <button onClick={removeLast} disabled={orderedWords.length === 0} className="bg-red-100 text-red-600 px-5 py-2 rounded-xl font-bold">
            تراجع
          </button>
          <button onClick={resetPuzzle} className="bg-slate-200 text-slate-800 px-5 py-2 rounded-xl font-bold">
            إعادة
          </button>
        </div>
        {puzzleFeedback !== null && (
          <p className={`mt-4 text-lg font-bold ${puzzleFeedback ? 'text-green-600' : 'text-red-600'}`}>
            {puzzleFeedback ? "✓ إجابة صحيحة! أحسنت." : "✗ خطأ، حاول مرة أخرى."}
          </p>
        )}
      </div>

      {/* 2. لعبة الذاكرة */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-xl font-bold text-blue-900 mb-4">🃏 لعبة الذاكرة (طابق المصطلح بالتعريف)</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {memoryGrid.map((card) => {
            const isFlipped = flipped.includes(card.id) || matched.includes(card.id);
            return (
              <button
                key={card.id}
                onClick={() => handleFlip(card)}
                className={`h-28 rounded-xl text-center p-2 font-medium transition-all ${
                  isFlipped
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                } ${matched.includes(card.id) ? "opacity-70" : ""}`}
              >
                {isFlipped ? card.text : "؟"}
              </button>
            );
          })}
        </div>
        <div className="flex justify-between items-center">
          <p className="text-slate-600">
            المطابقات: {matched.length / 2} / {memoryCards.length / 2}
          </p>
          <button onClick={resetMemory} className="bg-slate-200 text-slate-800 px-5 py-2 rounded-xl font-bold">
            إعادة
          </button>
        </div>
      </div>

      {/* 3. تصنيف البرامج */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-xl font-bold text-blue-900 mb-4">📂 صنف البرامج حسب وظيفتها</h3>
        <div className="flex flex-wrap gap-2 mb-6">
          {unassignedPrograms.map((prog) => (
            <span key={prog} className="bg-blue-50 text-blue-800 px-3 py-1 rounded-full font-medium">
              {prog}
            </span>
          ))}
          {unassignedPrograms.length === 0 && !classifySubmitted && (
            <span className="text-slate-400">تم تصنيف جميع البرامج</span>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="border-2 border-dashed border-slate-300 p-3 rounded-xl min-h-[80px]"
              onClick={() => {
                // اختر أول برنامج غير معين
                if (!classifySubmitted && unassignedPrograms.length > 0) {
                  handleDrop(unassignedPrograms[0], cat.id);
                }
              }}
            >
              <p className="font-bold text-slate-700 mb-2">{cat.name}</p>
              <div className="flex flex-wrap gap-1">
                {Object.entries(assigned)
                  .filter(([_, catId]) => catId === cat.id)
                  .map(([prog]) => (
                    <span
                      key={prog}
                      className={`px-2 py-0.5 rounded-full text-sm ${
                        classifySubmitted
                          ? cat.correct.includes(prog)
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                          : "bg-white border"
                      }`}
                    >
                      {prog} {classifySubmitted && (cat.correct.includes(prog) ? "✓" : "✗")}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>
        {!classifySubmitted ? (
          <button
            onClick={checkClassification}
            disabled={Object.keys(assigned).length < programs.length}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl font-bold disabled:opacity-50"
          >
            تصحيح التصنيف
          </button>
        ) : (
          <div>
            <button onClick={resetClassification} className="bg-slate-200 text-slate-800 px-5 py-2 rounded-xl font-bold">
              إعادة المحاولة
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ------------------------- المكون الرئيسي (الاختبار + الأنشطة) -------------------------
export default function QuizPage() {
  const [userAnswers, setUserAnswers] = useState({});
  const [showScore, setShowScore] = useState(false);
  const [score, setScore] = useState(0);
  const [showReview, setShowReview] = useState(false);
  const [activeTab, setActiveTab] = useState("quiz");

  const handleOptionChange = (questionId, selected) => {
    if (showScore) return;
    setUserAnswers({ ...userAnswers, [questionId]: selected });
  };

  const handleSubmit = () => {
    let correct = 0;
    quizQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.answer) correct++;
    });
    setScore(correct);
    setShowScore(true);
  };

  const restartQuiz = () => {
    setUserAnswers({});
    setShowScore(false);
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
            <>
              {!showScore && !showReview && (
                <div>
                  <h2 className="text-2xl font-bold text-blue-900 mb-8">أجب عن جميع الأسئلة التالية</h2>
                  <div className="space-y-8">
                    {quizQuestions.map((q, idx) => (
                      <div key={q.id} className="border-b pb-6 last:border-0">
                        <p className="font-semibold text-slate-800 mb-3">
                          {idx + 1}. {q.question}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, i) => (
                            <label
                              key={i}
                              className={`flex items-center gap-2 p-3 rounded-xl border-2 transition cursor-pointer ${
                                userAnswers[q.id] === opt
                                  ? "border-blue-600 bg-blue-50"
                                  : "border-slate-200 hover:border-blue-300"
                              }`}
                            >
                              <input
                                type="radio"
                                name={`question-${q.id}`}
                                value={opt}
                                checked={userAnswers[q.id] === opt}
                                onChange={() => handleOptionChange(q.id, opt)}
                                className="w-4 h-4 text-blue-600"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={handleSubmit}
                    disabled={Object.keys(userAnswers).length < quizQuestions.length}
                    className="w-full mt-8 bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 disabled:opacity-50 transition"
                  >
                    تصحيح الإجابات ✅
                  </button>
                </div>
              )}

              {showScore && !showReview && (
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-blue-900 mb-4">انتهى الاختبار! 🎉</h2>
                  <p className="text-xl mb-6">
                    لقد حصلت على <span className="text-blue-600 font-bold">{score}</span> من {quizQuestions.length}
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <button onClick={restartQuiz} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700">
                      إعادة المحاولة 🔄
                    </button>
                    <button onClick={() => setShowReview(true)} className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700">
                      كشف الإجابات ✅
                    </button>
                  </div>
                </div>
              )}

              {showReview && (
                <div>
                  <h2 className="text-2xl font-bold text-blue-900 mb-6 border-b pb-4">مراجعة الإجابات</h2>
                  <div className="space-y-6 max-h-[60vh] overflow-y-auto pl-2">
                    {quizQuestions.map((q, i) => {
                      const userAnswer = userAnswers[q.id];
                      const isCorrect = userAnswer === q.answer;
                      return (
                        <div
                          key={q.id}
                          className={`p-4 rounded-xl border-2 ${isCorrect ? "border-green-100 bg-green-50" : "border-red-100 bg-red-50"}`}
                        >
                          <p className="font-bold text-slate-800 mb-2">
                            {i + 1}. {q.question}
                          </p>
                          <p className="text-sm">
                            إجابتك:{" "}
                            <span className={isCorrect ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                              {userAnswer || "لم تجب"}
                            </span>
                          </p>
                          {!isCorrect && (
                            <p className="text-sm text-green-600">
                              الإجابة الصحيحة: <b>{q.answer}</b>
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <button
                    onClick={restartQuiz}
                    className="w-full mt-8 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700"
                  >
                    إعادة الاختبار من جديد
                  </button>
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