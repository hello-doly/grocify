import React from 'react'
import Heading from '../Heading/Heading'
import Basket from '../../assets/basket-full-vegetables.png'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from 'react-icons/fa'

const Values = () => {

    const leftValues = value.slice(0, 2).map((item) => {
        return (<div key={item.id} className='flex md:flex-row-reverse items-center gap-7'>
            <div>
                <span className='flex justify-center items-center text-3xl text-white bg-linear-to-b from-red-600 to-orange-400 w-15 h-15 rounded-full hover:scale-105 hover:from-orange-600 transition-all duration-300 cursor-pointer'>{item.icon}</span>
            </div>
            <div className='md:text-right'>
                <h3 className='text-zinc-800 text-3xl font-bold'>{item.tital}</h3>
                <p className='text-zinc-600 mt-2'>{item.para}</p>
            </div>
        </div>)
    })
    const rightValues = value.slice(2).map((item) => {
        return (
        <div key={item.id} className='flex items-center gap-7'>
            <div>
                <span className='flex justify-center items-center text-3xl text-white bg-linear-to-b from-red-600 to-orange-400 w-15 h-15 rounded-full hover:scale-105 hover:from-orange-600 transition-all duration-300 cursor-pointer'>{item.icon}</span>
            </div>
            <div>
                <h3 className='text-zinc-800 text-3xl font-bold'>{item.tital}</h3>
                <p className='text-zinc-600 mt-2 '>{item.para}</p>
            </div>
        </div>)
    })
    return (
        <section>
            <div className='max-w-350 mx-auto px-10'>
                <Heading highlight="Our" heading="Value" />


                <div className='flex md:flex-row flex-col gap-15 md:gap-3 mt-15'>
                    {/* letf values */}
                    <div className='md:min-h-100 gap-15 flex flex-col justify-between'>
                        {leftValues}
                    </div>
                    {/* center image */}
                    <div className='md:flex w-1/2 hidden'>
                        <img src={Basket} />
                    </div>
                    {/* Right values */}
                    <div className='md:min-h-100 gap-15 flex flex-col justify-between'>
                        {rightValues}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Values


const value = [
    {
        id: 1,
        tital: 'Trust',
        para: 'It is a long established fact that a reader will be distracted by the readable.',
        icon: <FaHeart />
    },
    {
        id: 2,
        tital: 'Always Fresh',
        para: 'It is a long established fact that a reader will be distracted by the readable.',
        icon: <FaLeaf />
    },
    {
        id: 3,
        tital: 'Food Safety',
        para: 'Lorem ipsum is simply dummy text of the printing and typesetting indutry.',
        icon: <FaShieldAlt />
    },
    {
        id: 4,
        tital: '100% Organic',
        para: 'It is a long established fact that a reader will be distracted by the readable.',
        icon: <FaSeedling />
    },
]