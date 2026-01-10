import barrow from '../../assets/blackarrow.png'
import Accordion from '../Accordion'

export default function Feedback() {
  return (
    <section className="w-full max-w-[85%] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
      {/* Header */}
      <div className="text-center mb-12 lg:mb-16">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
          Fikr va mulohazalar
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Eng ko‘p beriladigan savollar va qisqa javoblar
        </p>
      </div>

      {/* Accordion Items */}
      <div className="space-y-4 max-w-4xl mx-auto">
        <Accordion
          title="Nega aynan Testify platformasini tanlashingiz kerak?"
          icon={barrow}
        >
          <p className="text-gray-700 leading-relaxed">
            Chunki bizning testlarimiz real imtihon formatiga 90%+ mos keladi va 
            natijalar juda aniq va ishonchli bo‘ladi.
          </p>
        </Accordion>

        <Accordion
          title="Testify sizga qanday yordam bera oladi?"
          icon={barrow}
        >
          <p className="text-gray-700 leading-relaxed">
            Testify orqali ingliz tili darajangizni tez va aniq aniqlashingiz mumkin. 
            Barcha testlar <strong>bepul</strong>, natijalar esa bir necha daqiqada tayyor bo‘ladi.
          </p>
        </Accordion>

        <Accordion
          title="Darajamni qanday oshirishni bilmayman"
          icon={barrow}
        >
          <p className="text-gray-700 leading-relaxed">
            Biz bilan bog‘laning! Tajribali maslahatchilarimiz sizga qiyinchilik 
            tug‘dirayotgan mavzular bo‘yicha bepul maslahat berishadi va eng samarali 
            yo‘nalishlarni ko‘rsatib berishadi.
          </p>
        </Accordion>

        <Accordion
          title="Mening vaqtim yo‘q"
          icon={barrow}
        >
          <p className="text-gray-700 leading-relaxed">
            Hech qanday muammo yo‘q! Barcha testlar <strong>onlayn</strong> va 
            <strong> 24/7</strong> mavjud — sizga qulay bo‘lgan istalgan vaqtda 
            boshlashingiz mumkin.
          </p>
        </Accordion>
      </div>

      {/* Optional: Call to action at the bottom */}
      <div className="text-center mt-12 lg:mt-16">
        <p className="text-gray-600 mb-6">
          Hali ham savollaringiz bormi?
        </p>
        <button className="bg-[#3F9CFB] hover:bg-[#2e8aea] text-white font-medium py-3 px-10 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg">
          Biz bilan bog‘lanish
        </button>
      </div>
    </section>
  )
}