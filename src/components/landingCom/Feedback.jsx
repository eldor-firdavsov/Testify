import barrow from '../../assets/blackarrow.png'


export default function Feedback() {
    return (
        <>
        <h1 className='text-3xl font-bold  px-30 my-15'>Fikr va mulohaza</h1>

        <div className='bg-[#f0f8ff] w-100% p-10 flex flex-col gap-20 mx-30'>
            <div className='flex bg-white p-5 rounded-2xl items-center justify-around gap-15'>
                <div className='flex flex-col gap-5'>
                <h1 className='text-2xl font-bold'>Nega aynan Testify platformasini tanlashingiz kerak</h1>
                <p>Chunki bizda hammasi aniq va litsenziyalangan</p>

                </div>
                <img className='text-black w-6 h-6 ' src={barrow} alt="" />
                
            </div>
             <div className='flex  bg-white rounded-2xl items-center justify-around gap-15'>
                <div className='flex flex-col gap-5'>
                <h1 className='text-2xl font-bold'>Nega aynan Testify platformasini tanlashingiz kerak</h1>
                <p>Chunki bizda hammasi aniq va litsenziyalangan</p>

                </div>
                <img className='text-black w-6 h-6 ' src={barrow} alt="" />
                
            </div>
             <div className='flex bg-white rounded-2xl items-center justify-around gap-15'>
                <div className='flex flex-col gap-5'>
                <h1 className='text-2xl font-bold'>Nega aynan Testify platformasini tanlashingiz kerak</h1>
                <p>Chunki bizda hammasi aniq va litsenziyalangan</p>

                </div>
                <img className='text-black w-6 h-6 ' src={barrow} alt="" />
                
            </div>
             <div className='flex bg-white rounded-2xl items-center justify-around gap-15'>
                <div className='flex flex-col gap-5'>
                <h1 className='text-2xl font-bold'>Nega aynan Testify platformasini tanlashingiz kerak</h1>
                <p>Chunki bizda hammasi aniq va litsenziyalangan</p>

                </div>
                <img className='text-black w-6 h-6' src={barrow} alt="" />
                
            </div>
        </div>
        </>
    )
}