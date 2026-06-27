import React from 'react'
import { FaStar } from 'react-icons/fa'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Heading from '../Heading/Heading'
import { Review } from '../../assets/assets';
import 'swiper/css';
import 'swiper/css/navigation';


import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'

const Testimonials = () => {
  return (
    <section>
      <div className='max-w-350 mx-auto px-10 py-20 '>
        <Heading highlight='Customers' heading='Saying' />

        <div className='py-5 mt-5 flex justify-end gap-x-3'>
          <button className='custom-prev flex justify-center items-center text-2xl rounded-lg w-11 h-11 text-zinc-800 hover:bg-linear-to-b hover:from-red-600 hover:to-orange-500 hover:text-white cursor-pointer transition-all duration-300 bg-zinc-100'>
            <IoIosArrowBack />
          </button>
          <button className='custom-next flex justify-center items-center text-2xl rounded-lg w-11 h-11 text-zinc-800 hover:bg-linear-to-b hover:from-red-600 hover:to-orange-500 hover:text-white cursor-pointer transition-all duration-300 bg-zinc-100'>
            <IoIosArrowForward />
          </button>
        </div>

        <Swiper navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev"
        }} loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]} className="mySwiper">
          {
            Review.map((item) => {
              return (
                <SwiperSlide key={item.id} className='bg-zinc-100 rounded-xl p-8 '>
                  <div className='flex gap-5 items-center'>
                    <div className='w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden'>
                      <img src={item.image} alt="image" className='w-full h-full ' />
                    </div>

                    <div>
                      <h5 className='text-xl font-bold'>{item.name}</h5>
                      <p className='text-zinc-600'>
                        {item.profession}
                      </p>

                      {/* star rating */}
                      <span className='flex text-yellow-400 mt-3 text-xl gap-1'>
                        {Array.from({ length: item.rating }, (_, index) => (
                          <FaStar />
                        ))}
                      </span>
                    </div>
                  </div>
                  <div className='mt-10 min-h-[15vh]'>
                    <p className='text-zinc-600'>{item.para}</p>
                  </div>
                </SwiperSlide>
              )
            })
          }
        </Swiper>


      </div>
    </section>
  )
}

export default Testimonials
