import tick from "../../assets/tick.png";
import soat from "../../assets/soat.png";
import arrow from "../../assets/arrow.png";

export default function Grammar() {
  return (
    <section className="w-full py-16 lg:py-24">
      {/* Main content wrapper - max 85% width */}
      <div className="w-full max-w-[85%] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Header + Features */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 lg:gap-16 mb-16 lg:mb-24">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-gray-900 max-w-3xl">
            Istalgan joyda, o‘zingizga qulay vaqtda  
            <span className="text-[#3F9CFB] block mt-2">test topshiring</span>
          </h1>

          <div className="flex flex-wrap gap-8 sm:gap-12 lg:gap-16">
            {["Reading", "Grammar", "Listening", "Vocabulary"].map((item) => (
              <div 
                key={item} 
                className="flex flex-col items-center gap-3 group"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-blue-50 flex items-center justify-center transition-transform group-hover:scale-110">
                  <img className="w-6 h-6 sm:w-7 sm:h-7" src={tick} alt="" />
                </div>
                <span className="text-sm sm:text-base lg:text-lg font-medium text-gray-700 text-center">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Card 1 - Quick Grammar */}
          <div className="
            group relative bg-gradient-to-br from-[#3F9CFB] to-[#1e7fd4] 
            rounded-3xl p-8 lg:p-10 text-white overflow-hidden
            transition-all duration-400 hover:shadow-2xl hover:shadow-blue-500/30
            hover:-translate-y-2
          ">
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 lg:mb-8">
                <img className="w-9 h-9 lg:w-11 lg:h-11" src={soat} alt="" />
              </div>

              <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                Tezkor Gramatika
              </h2>

              <p className="text-blue-100/90 text-base lg:text-lg leading-relaxed mb-10 lg:mb-12 max-w-md">
                Qisqa vaqt ichida grammatika bilimingizni sinab ko‘ring — samarali va qulay
              </p>

              <button className="
                group/btn mt-auto flex items-center justify-between gap-4 
                px-7 py-4 bg-white/10 backdrop-blur-sm border border-white/30 rounded-2xl 
                font-medium text-white hover:bg-white hover:text-[#1e7fd4]
                transition-all duration-300 hover:scale-[1.02] active:scale-100
              ">
                <span>Testga o‘tish</span>
                <img 
                  className="w-7 h-7 transition-transform duration-300 group-hover/btn:translate-x-2" 
                  src={arrow} 
                  alt="" 
                />
              </button>
            </div>
          </div>

          {/* Card 2 - IT Test */}
          <div className="
            group relative bg-gradient-to-br from-[#001233] to-[#001845] 
            rounded-3xl p-8 lg:p-10 text-white overflow-hidden
            transition-all duration-400 hover:shadow-2xl hover:shadow-indigo-900/40
            hover:-translate-y-2
          ">
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 lg:mb-8">
                <img className="w-9 h-9 lg:w-11 lg:h-11" src={soat} alt="" />
              </div>

              <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                IT English Test
              </h2>

              <p className="text-blue-100/80 text-base lg:text-lg leading-relaxed mb-10 lg:mb-12 max-w-md">
                IT sohasida ishlatiladigan ingliz tilini professional darajada sinab ko‘ring
              </p>

              <button className="
                group/btn mt-auto flex items-center justify-between gap-4 
                px-7 py-4 bg-white/10 backdrop-blur-sm border border-white/30 rounded-2xl 
                font-medium text-white hover:bg-white hover:text-[#001233]
                transition-all duration-300 hover:scale-[1.02] active:scale-100
              ">
                <span>Testga o‘tish</span>
                <img 
                  className="w-7 h-7 transition-transform duration-300 group-hover/btn:translate-x-2" 
                  src={arrow} 
                  alt="" 
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}