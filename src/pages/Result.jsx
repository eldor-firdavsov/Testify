import logo from '../assets/TestifyLogo.png';
import vector from '../assets/Vector.png';

export default function Result() {
  return (
    <div className="flex flex-col justify-center items-center w-full px-4 sm:px-6 lg:px-10 py-10 gap-10">

      {/* Logo va text */}
      <img className="w-40 sm:w-48 lg:w-60" src={logo} alt="Testify Logo" />
      <p className="text-center">This is to certify that</p>
      <h1 className="text-[#3F9CFB] text-2xl font-bold text-center">Bakhriddinov Mustafo</h1>
      <p className="text-center">
        has achieved CEFR C1 in <b className="text-[#3F9CFB]">Testify</b> tests
      </p>

      {/* Score Card */}
      <div className="bg-blue-600 w-full rounded-2xl flex flex-col lg:flex-row justify-between items-center p-8 lg:p-12 relative">

        {/* Vector + 599 */}
        <div className="relative flex justify-center items-center w-full lg:w-auto">
          <img className="w-40 lg:w-56" src={vector} alt="Vector" />
          <span className="absolute text-[80px] lg:text-[120px] font-bold text-white">
            599
          </span>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-6 w-full lg:w-auto mt-6 lg:mt-0">
          <h1 className="text-white text-2xl lg:text-3xl font-semibold">C1 Advanced</h1>

          <div className="flex flex-wrap gap-6">
            {["Reading", "Listening", "Vocabulary", "Writing"].map((item) => (
              <div key={item} className="flex flex-col gap-2 w-[150px]">
                <h1 className="text-white font-medium">{item}</h1>
                {/* 70% width line, joj rang */}
                <div className="h-1 bg-[#F5DEB3] w-[70%] rounded-full"></div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
