import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'

const Card = ({img, title, price, key}) => {
    return (
        <div key={key} className='bg-zinc-100 p-5 rounded-xl'>
            {/* Card icon */}
            <div className='flex justify-between '>
                <span className='text-3xl text-zinc-300'>
                    <FaHeart />
                </span>
                <button className='bg-linear-to-b from-red-600 to-orange-500 text-white text-xl px-4 py-3 rounded-lg'><FaPlus /></button>
            </div>
            {/* Card imga?ge */}
            <div className='w-full h-50 '>
                <img className='w-full h-full mx-auto object-contain' src={img} />
            </div>
            {/* Card contant */}
            <div className='text-center '>
                <h3 className='text-2xl font-semibold'>{title}</h3>
                <p className='text-2xl font-bold mt-4 mb-3'>{price}</p>
                <Button contant="Shop Now" />
            </div>
        </div>
    )
}

export default Card
