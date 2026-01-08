import { Link, Outlet } from "react-router-dom";

export default function Tests() {
  return (
    <section className="w-full  pt-10 px-6 animate-in fade-in duration-700">
      <div className="text-center mb-16 space-y-3">
        <h1 className="text-4xl  text-gray-900 font-semibold">
          Test turini tanlang
        </h1>
        <p className="text-gray-400 font-light text-lg">O'zingizga qulay formatni tanlang</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        {/* Quick Test Card */}
        <div className="group relative flex flex-col items-center text-center p-12 bg-white rounded-[2.5rem] border border-gray-50 transition-all duration-500 ">
          <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-xl mb-8 group-hover:bg-blue-50 group-hover:text-[#3F9CFB] transition-colors duration-500">
            ⚡
          </div>
          <h2 className="text-2xl font-medium text-gray-800 mb-3">Tezkor test</h2>
          <p className="text-[15px] text-gray-400 font-light mb-10 leading-relaxed max-w-[240px]">
            Natijalarni bir necha daqiqalar ichida aniqlang
          </p>
          <Link to="quick-test" className="w-full">
            <button className="w-full cursor-pointer bg-[#3F9CFB] border border-gray-100 py-4 text-white font-medium rounded-2xl transition-all duration-300 hover:bg-[#2e8aea] hover:text-white hover: active:scale-[0.98]">
              Boshlash
            </button>
          </Link>
        </div>

        {/* Mock Test Card */}
        <div className="group relative flex flex-col items-center text-center p-12 bg-white rounded-[2.5rem] border border-gray-50 transition-all duration-500 ">
          <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-xl mb-8 group-hover:bg-blue-50 group-hover:text-[#3F9CFB] transition-colors duration-500">
            🎓
          </div>
          <h2 className="text-2xl font-medium text-gray-800 mb-3">English sertifikat</h2>
          <p className="text-[15px] text-gray-400 font-light mb-10 leading-relaxed max-w-[240px]">
            CEFR darajangizni professional mock orqali aniqlang
          </p>
          <Link to="mock-test" className="w-full">
            <button className="w-full cursor-pointer bg-[#3F9CFB] border border-gray-100 py-4 text-white font-medium rounded-2xl transition-all duration-300 hover:bg-[#2e8aea] hover:text-white hover: active:scale-[0.98]">
              Boshlash
            </button>
          </Link>
        </div>
      </div>

      <div className="mt-20">
        <Outlet />
      </div>
    </section>
  );
}