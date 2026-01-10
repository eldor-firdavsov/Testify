import { useState } from "react";
import { readingData } from "../data/data.js";
import { useTest } from "../context/TestContext";

export default function ReadingMock() {
  const { setReading } = useTest(); // save results
  const [section, setSection] = useState("mc");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const sectionMap = {
    mc: readingData.multipleChoice,
    tf: readingData.trueFalse,
    gap: readingData.gapFill
  };

  const questions = sectionMap[section];
  const question = questions[current];
  const progress = ((current + 1) / questions.length) * 100;

  const allQuestions = [
    ...readingData.multipleChoice,
    ...readingData.trueFalse,
    ...readingData.gapFill
  ];

  const handleAnswer = value => {
    setAnswers(prev => ({ ...prev, [question.id]: value }));
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent(p => p + 1);
    }
  };

  const isTestComplete = () => {
    return allQuestions.every(q => answers[q.id]);
  };

  const handleFinish = () => {
    if (!isTestComplete()) {
      setShowConfirm(true);
      return;
    }
    setShowResult(true);

    const result = calculateScore();
    // save reading result to context
    setReading(result);
  };

  const calculateScore = () => {
    let correct = 0;

    allQuestions.forEach(q => {
      if (
        answers[q.id]
          ?.toString()
          .trim()
          .toLowerCase() === q.answer.toLowerCase()
      ) {
        correct++;
      }
    });

    const percent = Math.round((correct / allQuestions.length) * 100);

    // CEFR level logic (example)
    let cefr = "A1";
    if (percent >= 90) cefr = "C2";
    else if (percent >= 80) cefr = "C1";
    else if (percent >= 70) cefr = "B2";
    else if (percent >= 60) cefr = "B1";
    else if (percent >= 45) cefr = "A2";

    return { correct, total: allQuestions.length, percent, cefr };
  };

  if (showResult) {
    const result = calculateScore();

    return (
      <section className="w-full py-20 flex justify-center">
        <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-xl w-full">
          <h1 className="text-4xl font-bold mb-6">Natija 🎯</h1>
          <p className="text-6xl font-black text-[#3F9CFB] mb-4">
            {result.percent}%
          </p>
          <p className="text-gray-500 text-lg">
            To‘g‘ri javoblar: {result.correct} / {result.total}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-10 px-4 flex justify-center">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Progress */}
        <div className="bg-gray-100 h-2">
          <div
            className="bg-[#3F9CFB] h-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="p-10">

          {/* Passage */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-3">
              {readingData.passage.title}
            </h2>
            <p className="text-gray-500 whitespace-pre-line">
              {readingData.passage.text}
            </p>
          </div>

          {/* Section switch */}
          <div className="flex gap-3 mb-6">
            {["mc", "tf", "gap"].map(s => (
              <button
                key={s}
                onClick={() => {
                  setSection(s);
                  setCurrent(0);
                }}
                className={`px-6 py-2 rounded-xl font-bold
                  ${section === s
                    ? "bg-[#3F9CFB] text-white"
                    : "bg-gray-100 text-gray-400"
                  }`}
              >
                {s === "mc"
                  ? "Multiple choice"
                  : s === "tf"
                  ? "True / False"
                  : "Gap fill"}
              </button>
            ))}
          </div>

          {/* Question */}
          <h3 className="text-xl font-semibold mb-6">
            {section === "tf" ? question.statement : question.question}
          </h3>

          {/* Options */}
          {section === "mc" && (
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {question.options.map(opt => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className={`p-5 rounded-2xl border-2 font-bold
                    ${answers[question.id] === opt
                      ? "border-[#3F9CFB] bg-blue-50 text-[#3F9CFB]"
                      : "border-gray-100 text-gray-500"
                    }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {section === "tf" && (
            <div className="grid grid-cols-3 gap-4 mb-8">
              {["TRUE", "FALSE", "NOT GIVEN"].map(opt => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className={`p-4 rounded-xl border-2 font-bold
                    ${answers[question.id] === opt
                      ? "border-[#3F9CFB] bg-blue-50 text-[#3F9CFB]"
                      : "border-gray-100 text-gray-500"
                    }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {section === "gap" && (
            <input
              value={answers[question.id] || ""}
              onChange={e => handleAnswer(e.target.value)}
              placeholder="Javobingizni yozing..."
              className="w-full border-2 rounded-xl px-5 py-4 mb-8
              focus:border-[#3F9CFB] outline-none"
            />
          )}

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              disabled={current === 0}
              onClick={() => setCurrent(p => p - 1)}
              className="px-8 py-3 rounded-xl bg-gray-100 font-bold disabled:opacity-40"
            >
              Oldingi
            </button>

            {current + 1 === questions.length ? (
              <button
                onClick={handleFinish}
                className="px-10 py-3 rounded-xl bg-[#3F9CFB] text-white font-bold"
              >
                Testni yakunlash
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!answers[question.id]}
                className="px-10 py-3 rounded-xl bg-[#3F9CFB] text-white font-bold disabled:bg-gray-300"
              >
                Keyingi
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Confirm modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl max-w-md w-full text-center">
            <h2 className="text-2xl font-bold mb-4">
              Rostdan ham chiqmoqchimisiz?
            </h2>
            <p className="text-gray-500 mb-6">
              Tugatilmagan savollar bor.
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-6 py-3 rounded-xl bg-gray-100 font-bold"
              >
                Yo‘q
              </button>
              <button
                onClick={() => {
                  setShowConfirm(false);
                  setShowResult(true);
                  const result = calculateScore();
                  setReading(result);
                }}
                className="px-6 py-3 rounded-xl bg-red-500 text-white font-bold"
              >
                Ha, chiqaman
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
