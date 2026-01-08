import tick from "../../assets/tick.png";
import soat from "../../assets/soat.png";
import arrow from "../../assets/arrow.png";

export default function Grammar() {
    return (
        <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">

            {/* TOP */}
            <div className="flex flex-col justify-around lg:flex-row gap-8 lg:gap-106 items-start">

                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug">
                    Istalgan joyda, o’zingizga <br />
                    qulay vaqtda test ishlash <br />
                    imkoniyati
                </h1>

                <div className="flex flex-wrap gap-6 sm:gap-10">
                    {["Reading", "Grammar test", "Listening", "Vocabulary"].map(item => (
                        <div
                            key={item}
                            className="flex flex-col items-center gap-2 sm:gap-4"
                        >
                            <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-center">
                                {item}
                            </h2>
                            <img
                                className="w-6 h-6 sm:w-9 sm:h-9"
                                src={tick}
                                alt=""
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* CARDS */}
            <div className="mt-12 lg:mt-24 flex flex-col lg:flex-row gap-8 lg:gap-16">

                {/* CARD 1 */}
                <div className="w-full flex flex-col gap-5 lg:gap-8 rounded-2xl p-5 lg:p-8 bg-[#3F9CFB]">
                    <img className="w-12 h-12 lg:w-20 lg:h-20" src={soat} alt="" />

                    <h2 className="text-lg lg:text-2xl text-white font-semibold">
                        Tezkor Gramatika
                    </h2>

                    <p className="text-[#C8E3FE] text-sm lg:text-base leading-relaxed">
                        Davomiyligi qisqa, vaqtni tejab hamda <br />
                        gramatika test ishlash uchun.
                    </p>

                    <button className="mt-auto flex items-center justify-between px-5 py-3 border-2 border-white rounded-md text-[#C8E3FE] hover:bg-white hover:text-[#3F9CFB] transition">
                        <span>Testga o’tish</span>
                        <img className="w-6 h-6 lg:w-8 lg:h-8" src={arrow} alt="" />
                    </button>
                </div>

                {/* CARD 2 */}
                <div className="w-full flex flex-col gap-5 lg:gap-8 rounded-2xl p-5 lg:p-8 bg-[#001233]">
                    <img className="w-12 h-12 lg:w-20 lg:h-20" src={soat} alt="" />

                    <h2 className="text-lg lg:text-2xl text-white font-semibold">
                        IT test
                    </h2>

                    <p className="text-[#C8E3FE] text-sm lg:text-base leading-relaxed">
                        Davomiyligi qisqa, vaqtni tejab hamda <br />
                        gramatika test ishlash uchun.
                    </p>

                    <button className="mt-auto flex items-center justify-between px-5 py-3 border-2 border-white rounded-md text-white hover:bg-white hover:text-[#001233] transition">
                        <span>Testga o’tish</span>
                        <img className="w-6 h-6 lg:w-8 lg:h-8" src={arrow} alt="" />
                    </button>
                </div>
            </div>
        </section>
    );
}
