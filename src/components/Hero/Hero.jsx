import React from 'react'
import Grocery from '../../assets/grocery.png'
import Button from '../Button/Button'

const Hero = () => {
    return (
        <section>
            <div className='min-h-screen max-w-350 mx-auto px-10 flex md:flex-row flex-col items-center md:pt-25 pt-30'>
                {/* Hero Content */}
                <div className='flex-1 '>
                    <span className='bg-red-100 text-orange-500 text-lg px-5 py-2 rounded-full'>Export Best Qulality...</span>
                    <h1 className='md:text-7xl/20 text-5xl/14 font-bold mt-4'>
                        Tasty Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span> <br />In Your City
                    </h1>
                    <p className='text-zinc-600 md:text-lg text-md max-w-132.5 mt-5 mb-10 '>
                        Bred for a high content of beneficial substance. Our product are all fresh and healthy.
                    </p>
                    <Button contant="Shop Now" />
                </div>

                {/* Hero Image */}

                <div className='flex-1'>
                    <img src={Grocery} alt='Hero image' />
                </div>
            </div>
        </section>
    )
}

export default Hero
