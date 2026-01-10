import banner from '../../assets/group.jpg'
import arrow from '../../assets/arrow.png'
import { group } from '../../data/data.js'
import { FaInstagram } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

export default function Group() {
    return (
        <div className='md:px-29 w-100% px-5'>

            {/* BANNER */}
            <div className="w-full max-w-[1400px] h-auto lg:h-[300px] pxs-6 md:pl-6 lg:pl-[56px]   pt-6 lg:py-[38px] flex flex-col lg:flex-row items-center justify-between mt-10 lg:mt-25 rounded-[20px] bg-gradient-to-l from-[#1864EE] to-[#073256]">
                <div className="flex flex-col gap-4 lg:gap-6 text-center lg:text-left">
                    <p className="text-blue-300 text-sm lg:text-base">Vision up jamoasi</p>
                    <h1 className="text-xl sm:text-2xl lg:text-[30px] font-bold text-white">
                        Nega aynan <br />
                        Testify platformasi ?
                    </h1>
                    <button className="bg-[#3F9CFB] flex items-center justify-between w-full sm:w-60 hover:bg-[#2e8aea] text-white font-medium py-2 px-4 text-base lg:text-lg rounded-xl transition-all duration-300 shadow-md hover:shadow-lg">
                        <p>Jamoamiz haqida</p>
                        <img className='rotate-135 w-6 h-6' src={arrow} alt="" />
                    </button>
                </div>

                <img
                    className='w-full   lg:w-[450px] h-[200px] lg:h-[300px] mt-6 lg:mt-0 rounded-r-2xl object-cover'
                    src={banner}
                    alt=""
                />
            </div>

            {/* TITLE */}
            <h1 className='text-2xl lg:text-3xl text-black font-bold mt-10 lg:mt-15 mb-6 lg:mb-10'>
                Jamoa
            </h1>

            {/* CARDS */}
            <div className='flex justify-around'>
                <div className='flex flex-wrap justify-center lg:justify-start gap-6 lg:gap-15'>
                    {
                        group.map((items, index) => (
                            <div
                                key={index}
                                className='bg-[#D9D9D9] rounded-[20px] flex flex-col w-full sm:w-[320px] lg:w-[387px] hover:shadow-xl transition-shadow duration-300'
                            >
                                <img
                                    className='w-full h-[220px] lg:h-[282px] rounded-t-[20px] object-cover'
                                    src={items.imgUrl}
                                    alt=""
                                />

                                <div className='flex flex-col gap-4 p-5'>
                                    <h1 className='font-semibold text-lg lg:text-2xl'>
                                        {items.name}
                                    </h1>
                                    <p className='text-sm lg:text-base text-gray-700'>
                                        {items.description}
                                    </p>
                                </div>
                                <div className='flex items-center gap-35'>


                                <div className='flex gap-5 p-5 items-center text-xl text-[#073256]'>
                                    <a className='hover:text-[#1864EE]' href={items.link}><FaInstagram /></a>
                                    <a className='hover:text-[#1864EE]' href={items.tlink}><FaTelegram /></a>
                                    <a className='hover:text-[#1864EE]' href={items.git}><FaGithub /></a>
                                </div>

                                <p>{items.experience}+ tajriba</p>



                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}
