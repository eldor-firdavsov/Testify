// import { useNavigate } from "react-router-dom"
// import pc from "../../assets/pc.png"
// import note from '../../assets/note.jpg'

// export default function Main() {
//     const navigate = useNavigate();

//     return (
//         <div className='flex flex-col d md:w-100% md:gap-0 md:justify-around md:flex-row mt-10 md:mt-20 px-5 '>
//             {/* Left text block */}
//             <div className="flex flex-col gap-8 md:gap-16 md:w-1/2">
//                 <p className="text-blue-400 text-sm md:text-base">Testify Onlayn platformasi</p>
//                 <h1 className="text-2xl md:text-[50px] font-bold text-[#18242D]">
//                     Onlayn litsenziya- <br />
//                     langan daraja testlari
//                 </h1>
//                 <button  onClick={() => navigate("/login")} className="bg-[#3F9CFB] w-full md:w-60 hover:bg-[#2e8aea] text-white font-medium py-3 md:py-4 px-6 md:px-10 text-base md:text-lg rounded-xl transition-colors duration-300 shadow-md hover:shadow-lg cursor-pointer">
//                     Test topshirish
//                 </button>
//             </div>

//             {/* Right images block */}
//             <div className='flex flex-col md:flex-col  gap-4 mb-20 md:mb-60 md:gap-5 mt-8 md:mt-0 md:ml-10'>
//                 <div>
//                     <img className='w-full ongdan sm:w-[244px] h-[200px] sm:h-[183px] md:w-[380px] md:h-[285px] rounded-[10px] z-10 object-cover' src='https://www.shutterstock.com/image-vector/vector-illustration-girl-student-taking-600nw-2486041381.jpg' alt="" />
//                 </div>
//                 <div>
//                     <img className='w-full chapdan sm:w-[244px] h-[200px] sm:h-[183px] md:w-[380px] md:h-[285px]  rounded-[10px] z-10 object-cover md:relative md:left-8' src='https://thumbs.dreamstime.com/b/distance-education-woman-study-quarantine-young-people-studying-online-computer-internet-technology-student-learning-176678703.jpg' alt="" />
//                 </div>
//             </div>
//         </div>
//     )
// }

import { useNavigate } from "react-router-dom"
import pc from "../../assets/pc.png"
import note from '../../assets/note.jpg'

export default function Main() {
  const navigate = useNavigate()

  return (
    <section className="relative min-h-[80vh] md:min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-indigo-50/30 px-5 sm:px-6 lg:px-8 py-12 md:py-0 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 md:w-[600px] md:h-[600px] bg-blue-200/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-40 w-80 h-80 md:w-[500px] md:h-[500px] bg-indigo-200/20 rounded-full blur-3xl" />
      </div>

      {/* Main content wrapper - 85% max width */}
      <div className="relative z-10 w-full max-w-[85%] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
        {/* Left - Text + CTA */}
        <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6 lg:space-y-10">
          <p className="inline-block px-4 py-1.5 bg-blue-100/70 text-blue-700 font-medium rounded-full text-sm sm:text-base">
            Testify — Onlayn platforma
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            <span className="text-[#3F9CFB]">Onlayn</span> litsenziyalangan
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#3F9CFB] to-[#1e7fd4] bg-clip-text text-transparent">
              daraja testlari
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 font-light">
            Haqiqiy CEFR darajangizni tez, qulay va professional tarzda aniqlang
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <button
              onClick={() => navigate("/login")}
              className="px-8 sm:px-10 py-4 bg-gradient-to-r from-[#3F9CFB] to-[#1e7fd4] text-white font-semibold text-base sm:text-lg rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              Test topshirish
            </button>

            <button className="px-8 sm:px-10 py-4 bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-800 font-medium text-base sm:text-lg rounded-2xl hover:bg-white hover:shadow-md transition-all">
              Batafsil ma'lumot
            </button>
          </div>
        </div>

        {/* Right - Images */}
        <div className="relative w-full lg:w-1/2 max-w-md lg:max-w-none mt-8 lg:mt-0">
          <div className="relative flex justify-center lg:justify-end gap-6 md:gap-10">
            {/* Note image */}
            <div className="relative z-20 transform -rotate-6 translate-y-6 lg:translate-y-8 transition-all duration-500 hover:-translate-y-2 hover:rotate-0">
              <img
                src='https://www.shutterstock.com/image-vector/vector-illustration-girl-student-taking-600nw-2486041381.jpg'
                alt="Notebook"
                className="w-[240px] sm:w-[280px] lg:w-[380px] rounded-2xl shadow-2xl object-cover border border-white/40"
              />
            </div>

            {/* PC image */}
            <div className="relative z-10 transform rotate-6 -translate-y-10 lg:-translate-y-12 transition-all duration-500 hover:translate-y-0 hover:rotate-0 mt-12 lg:mt-20">
              <img
                src='https://thumbs.dreamstime.com/b/distance-education-woman-study-quarantine-young-people-studying-online-computer-internet-technology-student-learning-176678703.jpg'
                alt="Computer"
                className="w-[240px] sm:w-[280px] lg:w-[420px] rounded-2xl shadow-2xl object-cover border border-white/40"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}