import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import { Products } from '../../assets/assets';
import Card from '../Card/Card';
import { Link } from 'react-router-dom';


const Product = () => {

  const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'SeaFood'];
  const [activeTab, setActiveTab] = useState('All');

  let filterdItem = activeTab === 'All'
  ? Products : Products.filter(item => item.category === activeTab)

  const renderCards = filterdItem.slice(0,8).map(product =>{
    return(
      <Card img={product.image} title={product.title} price={product.price} key={product.id}  />
    )
  })

  return (
    <section>
      <div className='max-w-350 mx-auto px-10 py-20'>
        <Heading highlight='Our' heading='Products' />

        {/* Tabs */}
        <div className='flex flex-wrap gap-3 justify-center mt-10'>
          {categories.map((category, idx) => {
            return (
              <button key={idx} className={`rounded-lg px-5 py-2 text-lg cursor-pointer 
                ${activeTab === category ? 'bg-linear-to-b from-red-600 to-orange-400 text-white transition duration-300' : 'bg-zinc-100'}`}
                onClick={()=> setActiveTab(category)}
              >{category}</button>
            )
          })}
        </div>

        {/* Product Listing */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-9 mt-20'>
          {renderCards }
        </div>


        <div className='mt-15 mx-auto w-fit'>
         <Link to='/allproducts' className='bg-linear-to-b from-red-600 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:from-orange-600 transition-all duration-300 cursor-pointer'>See All</Link>
        </div>
      </div>
    </section>
  )
}

export default Product
