import { useState } from "react";
import ReadingMock from "../components/ReadingMock";
import Writing from "../components/Writing";

export default function MockTest() {
  const [step, setStep] = useState(null);

  if (step === "reading") {
    return <ReadingMock onFinish={() => setStep("writing")} />;
  }

  if (step === "writing") {
    return <Writing />;
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl w-full">
        <button
          onClick={() => setStep("reading")}
          className="bg-white p-10 rounded-3xl shadow-xl text-center hover:scale-105 transition"
        >
          <h2 className="text-3xl font-bold text-[#3F9CFB]">Reading</h2>
          <p className="text-gray-500 mt-2">Mock CEFR Reading Test</p>
        </button>

        <button
          onClick={() => setStep("writing")}
          className="bg-white p-10 rounded-3xl shadow-xl text-center hover:scale-105 transition"
        >
          <h2 className="text-3xl font-bold text-[#3F9CFB]">Writing</h2>
          <p className="text-gray-500 mt-2">AI Checked Writing</p>
        </button>
      </div>
    </section>
  );
}
