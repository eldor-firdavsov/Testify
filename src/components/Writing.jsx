import { useState } from "react";
import Groq from "groq-sdk";
import { useTest } from "../context/TestContext";

const groq = new Groq({ 
  apiKey: import.meta.env.VITE_GROQ_API, 
  dangerouslyAllowBrowser: true 
});

export default function Writing() {
  const { setWriting } = useTest(); // context integration
  const [essay, setEssay] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const TOPIC = `You are writing on an online discussion forum for adults.
The topic is: 'Modern technology has made people less patient.'
What is your opinion?
Discuss the advantages and disadvantages, giving reasons and examples.`;

  const wordCount = essay.trim() === "" ? 0 : essay.trim().split(/\s+/).length;

  const checkEssay = async () => {
    if (wordCount < 10) return alert("Iltimos, avval essay yozing!");
    
    setLoading(true);
    setResult(null);

    try {
      const chat = await groq.chat.completions.create({
        messages: [
          { 
            role: "system", 
            content: `You are an ELITE  and  CRITICAL CEFR Examiner. 
            SCORING LOGIC (OUT OF 75):
            1. Task Achievement (19 pts): < 180 words? Deduct 10 points. No advantages/disadvantages? Deduct 10 points.
            2. Lexical Resource (19 pts): Basic words ("good", "very", etc.) = MAX 9/19. C1 requires 'ubiquity', 'detrimental', etc.
            3. Grammatical Range (18 pts): No Passive Voice/Conditionals = MAX 8/18.
            4. Coherence (19 pts): Repetitive links = MAX 10/19.
            STRICT SCALE: C1 (65-75), B2 (51-64), B1 (38-50), Below B1 (0-37).
            Return ONLY JSON.` 
          },
          { 
            role: "user", 
            content: `TOPIC: ${TOPIC}\n\nUSER ESSAY: ${essay}\nACTUAL WORD COUNT: ${wordCount}\n\nReturn JSON:
            {
              "total_score": number,
              "cefr_level": "string",
              "breakdown": {
                "Grammar": "number/18",
                "Vocabulary": "number/19",
                "Coherence": "number/19",
                "Task": "number/19"
              },
              "penalty_applied": "string explaining exactly why points were cut",
              "recommendations": ["string"]
            }` 
          }
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0, 
        response_format: { type: "json_object" }
      });

      const parsed = JSON.parse(chat.choices[0].message.content);
      setResult(parsed);

      // save writing result to context
      setWriting({
        score: parsed.total_score,
        cefr: parsed.cefr_level
      });
    } catch (err) {
      alert("Xatolik: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            CEFR <span className="text-blue-600">Writing</span>
          </h1>
        </div>

        {/* Topic Card */}
        <div className="bg-white shadow-sm border-l-4 border-blue-600 rounded-r-xl p-6 mb-8">
          <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">Discussion Prompt</h2>
          <p className="text-gray-800 text-lg leading-relaxed italic">"{TOPIC}"</p>
          <div className="mt-3 inline-flex items-center text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded border border-red-100">
            ⚠️ REQUIRED: 180 - 200 WORDS
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-10">
          <textarea
            className="w-full p-6 text-gray-700 leading-relaxed focus:ring-0 border-none resize-none text-lg min-h-[350px] italic bg-slate-50/30"
            placeholder="Type your essay here..."
            value={essay}
            onChange={(e) => setEssay(e.target.value)}
          />
          
          <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t border-gray-100">
            <div className="flex flex-col">
              <span className={`text-sm font-bold transition-colors ${wordCount < 180 || wordCount > 200 ? "text-red-500" : "text-emerald-600"}`}>
                Word count: {wordCount}
              </span>
              <div className="w-24 h-1.5 bg-gray-200 rounded-full mt-1 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${wordCount < 180 ? "bg-red-500" : "bg-emerald-500"}`} 
                  style={{ width: `${Math.min((wordCount / 200) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
            
            <button
              onClick={checkEssay}
              disabled={loading || !essay.trim()}
              className={`px-8 py-3 rounded-full font-bold text-white transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Analyzing..." : "Get Score"}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-500">
            
            {/* Score Banner (Old Blue Style) */}
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
                <div className="text-center md:text-left">
                  <h3 className="text-blue-200 uppercase text-xs font-bold tracking-widest">Final CEFR Level</h3>
                  <div className="text-8xl font-black mt-1">{result.cefr_level}</div>
                </div>
                <div className="mt-6 md:mt-0 text-center md:text-right">
                  <div className="text-5xl font-bold">{result.total_score} <span className="text-blue-300 text-2xl">/ 75</span></div>
                  <p className="text-blue-200 mt-2 text-sm italic font-medium opacity-80">Evaluated by AI Examiner</p>
                </div>
              </div>
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white opacity-5 rounded-full"></div>
            </div>

            {/* Criteria Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(result.breakdown).map(([key, val], idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{key}</p>
                  <p className="text-2xl font-black text-gray-800 mt-1">{val}</p>
                </div>
              ))}
            </div>

            {/* Penalty Notice (Red Warning) */}
            <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-start gap-4">
              <span className="text-2xl">🚫</span>
              <div>
                <h4 className="text-red-800 font-bold uppercase text-xs mb-1">Penalty Breakdown</h4>
                <p className="text-red-700 font-medium italic">{result.penalty_applied}</p>
              </div>
            </div>

            {/* Recommendations (Professional List) */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-3 text-sm">💡</span>
                Examiner Recommendations
              </h4>
              <ul className="space-y-4">
                {result.recommendations?.map((rec, i) => (
                  <li key={i} className="flex items-start group">
                    <span className="flex-shrink-0 w-6 h-6 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold mt-1 mr-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors tracking-tighter italic">
                      {i+1}
                    </span>
                    <span className="text-gray-700 text-lg leading-relaxed font-medium">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
