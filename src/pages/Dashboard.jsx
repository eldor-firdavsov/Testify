import bigBen from '../assets/bigBen.png'

export default function Dashboard() {
  return (
    <section className="w-full   px-4 flex flex-col items-center justify-center ">
      <div className="w-full max-w-[1200px] mx-auto bg-white rounded-3xl shadow-xl overflow-hidden relative border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12 items-center min-h-[600px]">
          <div className="text-center md:text-left z-10">
            <p className="text-[#3F9CFB] text-xl leading-6 tracking-widest mb-3">TESTIFY</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4 max-w-[600px] mx-auto md:mx-0">
              Ingliz tili darajangizni aniqlang
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Tezkor testlar va sun'iy intellekt yordamida ingliz tilidagi bilimlaringizni baholang.
            </p>
            <button className="bg-[#3F9CFB] hover:bg-[#2e8aea] text-white font-medium py-4 px-10 text-lg rounded-xl transition-colors duration-300 shadow-md hover:shadow-lg cursor-pointer">
              Hoziroq boshlang
            </button>
          </div>

          <div className="relative flex justify-center md:justify-end items-center h-full">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                            w-72 h-72 sm:w-96 sm:h-96 md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px]
                            bg-[radial-gradient(circle,rgba(63,156,251,0.2)_0%,rgba(0,0,0,0)_70%)]
                            hidden md:block" />
            <div className="absolute top-80 right-80 translate-x-1/2 -translate-y-1/2
                            w-72 h-72 sm:w-96 sm:h-96 md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px]
                            bg-[radial-gradient(circle,rgba(63,156,251,0.2)_0%,rgba(0,0,0,0)_70%)]
                            hidden md:block" />

            <img
              src={bigBen}
              alt="Big Ben illustration"
              className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2
                         w-64 h-auto sm:w-80 md:w-96 lg:w-[450px] z-10
                         md:right-auto md:translate-x-0 md:top-1/2 md:-translate-y-1/2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}