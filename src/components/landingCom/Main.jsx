import { useNavigate } from "react-router-dom"
import pc from "../../assets/pc.png"
import note from '../../assets/note.jpg'

export default function Main() {
    const navigate = useNavigate();

    return (
        <div className='flex flex-col d md:w-100% md:gap-0 md:justify-around md:flex-row mt-10 md:mt-20 px-5 '>
            {/* Left text block */}
            <div className="flex flex-col gap-8 md:gap-16 md:w-1/2">
                <p className="text-blue-400 text-sm md:text-base">Testify Onlayn platformasi</p>
                <h1 className="text-2xl md:text-[50px] font-bold text-[#18242D]">
                    Onlayn litsenziya- <br />
                    langan daraja testlari
                </h1>
                <button  onClick={() => navigate("/login")} className="bg-[#3F9CFB] w-full md:w-60 hover:bg-[#2e8aea] text-white font-medium py-3 md:py-4 px-6 md:px-10 text-base md:text-lg rounded-xl transition-colors duration-300 shadow-md hover:shadow-lg cursor-pointer">
                    Test topshirish
                </button>
            </div>

            {/* Right images block */}
            <div className='flex flex-col md:flex-col  gap-4 mb-20 md:mb-60 md:gap-5 mt-8 md:mt-0 md:ml-10'>
                <div>
                    <img className='w-full ongdan sm:w-[244px] h-[200px] sm:h-[183px] md:w-[380px] md:h-[285px] rounded-[10px] z-10 object-cover' src={note} alt="" />
                </div>
                <div>
                    <img className='w-full chapdan sm:w-[244px] h-[200px] sm:h-[183px] md:w-[380px] md:h-[285px]  rounded-[10px] z-10 object-cover md:relative md:left-8' src={pc} alt="" />
                </div>
            </div>
        </div>
    )
}
