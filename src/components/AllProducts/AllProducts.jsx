import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import All from '../../assets/all-banner.jpg'


const AllProducts = () => {
  return (
    <div>
      <CategoryPage title="All Products"  bgImage={All} categories={['All']} />
      
    </div>
  )
}

export default AllProducts
