import logo from "../assets/TestifyLogo.png";
import vector from "../assets/Vector.png";
import { useTest } from "../context/TestContext";

export default function Result() {
  const { reading, writing, user } = useTest();

  if (!reading || !writing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Results not ready</p>
      </div>
    );
  }

  // Pick highest CEFR
  const cefrRank = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const finalCEFR =
    cefrRank.indexOf(reading.cefr) > cefrRank.indexOf(writing.cefr)
      ? reading.cefr
      : writing.cefr;

  const cefrToIelts = level => {
    const map = {
      A1: "3.0",
      A2: "4.0",
      B1: "5.0",
      B2: "6.5",
      C1: "7.5",
      C2: "8.5"
    };
    return map[level];
  };

  return (
    <div className="flex flex-col justify-center items-center w-full px-4 sm:px-6 lg:px-10 py-12 gap-10">

      {/* Logo */}
      <img className="w-40 sm:w-48 lg:w-60" src={logo} alt="Testify Logo" />

      {/* Certificate text */}
      <p className="text-center">This is to certify that</p>

      <h1 className="text-[#3F9CFB] text-2xl sm:text-3xl font-bold text-center">
        {user.first} {user.last}
      </h1>

      <p className="text-center">
        has successfully completed the <b className="text-[#3F9CFB]">Testify</b> mock test
      </p>

      {/* Score Card */}
      <div className="bg-blue-600 w-full max-w-5xl rounded-2xl flex flex-col lg:flex-row justify-between items-center p-8 lg:p-12 relative gap-10">

        {/* IELTS Big Score */}
        <div className="relative flex justify-center items-center">
          <img className="w-40 lg:w-56" src={vector} alt="Vector" />
          <span className="absolute text-[80px] lg:text-[120px] font-bold text-white">
            {cefrToIelts(finalCEFR)}
          </span>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-6 text-white w-full lg:w-auto">

          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold">
              CEFR {finalCEFR}
            </h1>
            <p className="opacity-90">
              IELTS Band {cefrToIelts(finalCEFR)}
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            {/* Reading */}
            <div className="flex flex-col gap-2 w-[160px]">
              <h2 className="font-medium">Reading</h2>
              <div className="h-1 bg-white/30 rounded-full">
                <div
                  className="h-full bg-[#F5DEB3] rounded-full"
                  style={{
                    width: `${reading.percent}%`
                  }}
                />
              </div>
              <span className="text-sm opacity-90">
                {reading.cefr} ({reading.percent}%)
              </span>
            </div>

            {/* Writing */}
            <div className="flex flex-col gap-2 w-[160px]">
              <h2 className="font-medium">Writing</h2>
              <div className="h-1 bg-white/30 rounded-full">
                <div
                  className="h-full bg-[#F5DEB3] rounded-full"
                  style={{
                    width: `${Math.min(
                      (writing.score / 75) * 100,
                      100
                    )}%`
                  }}
                />
              </div>
              <span className="text-sm opacity-90">
                {writing.cefr} ({writing.score}/75)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <p className="text-gray-400 text-sm text-center max-w-xl">
        This result is based on Reading and Writing mock assessments
        aligned with CEFR standards.
      </p>
    </div>
  );
}
