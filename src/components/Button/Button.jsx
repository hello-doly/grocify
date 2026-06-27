import React from 'react'

const Button = ({contant}) => {
  return (
    <div>
      <button className='bg-linear-to-b from-red-600 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:from-orange-600 transition-all duration-300 cursor-pointer'>{contant}</button>
    </div>
  )
}

export default Button
