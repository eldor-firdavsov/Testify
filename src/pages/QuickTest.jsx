import { useEffect, useState } from "react";
import { questions } from "../data/data.js";


export default function QuickTest() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [testQuestions, setTestQuestions] = useState>([]);
  const [current, setCurrent] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState({});
  const [mode, setMode] = useState("answering");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showResult, setShowResult] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const question = testQuestions[current];
  const progress = testQuestions.length ? ((current + 1) / testQuestions.length) * 100 : 0;

  /* ---------- LOGIC ---------- */
  const generateMultilevelTest = () => {
    const levelCounts = { A1: 5, A2: 5, B1: 5, B2: 5, C1: 3, C2: 2 };
    const result = [];
    const poolData = [...questions];
    Object.keys(levelCounts).forEach(level => {
      const pool = poolData.filter(q => q.level === level);
      for (let i = 0; i < levelCounts[level] && pool.length; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        result.push(pool.splice(idx, 1)[0]);
      }
    });
    return result;
  };

  const handleStart = () => {
    setTestQuestions(generateMultilevelTest());
    setStarted(true);
  };

  useEffect(() => {
    if (!started || finished || mode !== "answering" || isTransitioning) return;
    setTimeLeft(30);
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { handleCheck(); return 30; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [current, started, finished, mode, isTransitioning]);

  const handleCheck = () => {
    if (isTransitioning || !selected) return;
    setIsTransitioning(true);
    setAnswers(prev => ({ ...prev, [current]: selected }));
    setShowResult(true);

    if (selected === question.correctAnswer) setScore(prev => prev + 1);
    if (current === maxReached) setMaxReached(prev => prev + 1);

    setTimeout(() => {
      setShowResult(false);
      setSelected(null);
      if (current + 1 < testQuestions.length) {
        setCurrent(prev => prev + 1);
        setMode("answering");
      } else {
        setFinished(true);
      }
      setIsTransitioning(false);
    }, 1000);
  };

  const handleNext = () => {
    if (isTransitioning) return;
    if (mode === "review" && current < maxReached) {
      const next = current + 1;
      setCurrent(next);
      if (next === maxReached) {
        setMode("answering");
        setShowResult(false);
        setSelected(null);
      } else {
        setSelected(answers[next] ?? null);
        setShowResult(true);
      }
      return;
    }
    handleCheck();
  };

  const getLevel = () => {
    const percent = (score / testQuestions.length) * 100;
    if (percent < 20) return "A1";
    if (percent < 40) return "A2";
    if (percent < 60) return "B1";
    if (percent < 80) return "B2";
    if (percent < 90) return "C1";
    return "C2";
  };

  /* ---------- UI SCREENS ---------- */

  if (!started) {
    return (
      <section className="w-full py-10 px-4 flex justify-center">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-12 text-center border border-gray-50">
          <h1 className="text-4xl font-semibold mb-6 text-gray-800">Testni boshlashga tayyormisiz?</h1>
          <p className="text-xl text-gray-500 mb-10">Har bir savol uchun 30 sekund</p>
          <button
            onClick={handleStart}
            className="bg-[#3F9CFB] text-white py-4 px-12 text-xl rounded-2xl font-bold hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-blue-100"
          >
            Testni boshlash
          </button>
        </div>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="w-full py-10 px-4 flex justify-center">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-12 text-center border border-gray-50 animate-in zoom-in duration-300">
          <h1 className="text-4xl font-bold mb-6 text-gray-800">Test tugadi ✅</h1>
          <p className="text-6xl font-black text-[#3F9CFB] tracking-tighter">
            {score} / {testQuestions.length}
          </p>
          <p className="text-2xl mt-6 text-gray-600">
            Darajangiz: <span className="text-[#3F9CFB] font-bold">{getLevel()}</span>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-10 px-4 flex justify-center">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Animated Progress Bar */}
        <div className="bg-gray-100 h-2">
          <div
            className="bg-[#3F9CFB] h-full transition-all duration-700 ease-out shadow-[0_0_10px_#3F9CFB]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="p-10">
          <div className="flex justify-between mb-8 text-gray-400 font-bold text-xs uppercase tracking-widest">
            <span>{question.level} • {question.type}</span>
            {mode === "answering" && (
              <span className={`transition-colors duration-300 ${timeLeft <= 10 ? "text-red-500 animate-pulse" : ""}`}>
                {timeLeft}s
              </span>
            )}
          </div>

          <h2 className="text-3xl font-semibold mb-10 text-gray-800 leading-tight">
            {question.question}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {question.options.map(option => {
              const isCorrect = option === question.correctAnswer;
              const isSelected = selected === option;

              let style = "border-gray-100 bg-white text-gray-600 hover:border-[#3F9CFB]/30 hover:bg-gray-50";

              if (showResult) {
                if (isCorrect)
                  style = "border-green-500 bg-green-50 text-green-600 ring-2 ring-green-100 animate-in zoom-in-[0.98] duration-300";
                else if (isSelected)
                  style = "border-red-400 bg-red-50 text-red-500 ring-2 ring-red-100";
                else 
                  style = "border-gray-50 bg-white opacity-40 grayscale-[0.5]";
              } else if (isSelected) {
                style = "border-[#3F9CFB] bg-blue-50 text-[#3F9CFB] ring-2 ring-blue-100 scale-[1.02]";
              }

              return (
                <button
                  key={option}
                  disabled={mode === "review" || isTransitioning}
                  onClick={() => setSelected(option)}
                  className={`p-6 rounded-2xl border-2 text-left font-bold transition-all duration-200 active:scale-[0.97] ${style}`}
                >
                  <div className="flex justify-between items-center">
                    {option}
                    {showResult && isCorrect && <span>✓</span>}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-between items-center">
            <button
              onClick={() => {
                if (current === 0 || isTransitioning) return;
                const prev = current - 1;
                setCurrent(prev);
                setMode("review");
                setSelected(answers[prev] ?? null);
                setShowResult(true);
              }}
              disabled={current === 0 || isTransitioning}
              className="px-8 py-3 rounded-xl bg-gray-50 text-gray-400 font-bold hover:bg-gray-100 disabled:opacity-30 transition-all"
            >
              Oldingisi
            </button>

            <button
              onClick={handleNext}
              disabled={(mode === "answering" && !selected) || isTransitioning}
              className="px-10 py-3 rounded-xl bg-[#3F9CFB] text-white font-bold shadow-lg shadow-blue-100 hover:brightness-110 active:scale-95 disabled:bg-gray-300 disabled:shadow-none transition-all"
            >
              {isTransitioning ? "..." : "Keyingisi"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}