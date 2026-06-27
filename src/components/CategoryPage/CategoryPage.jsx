import React from 'react'
import Card from '../Card/Card'
import Banner from '../Banner/Banner'
import {Products} from '../../assets/assets'
const CategoryPage = ({title,bgImage,categories=[]}) => {

  let filteredItems = categories.includes('All')
  ?Products
  : Products.filter( itme=> categories.includes(itme.category))

  //const renderProduct = Products.map(product => {
  const renderProduct = filteredItems.map(product => {
    return(
      <Card img={product.image} title={product.name} price={product.price} />
    )
  })
  return (
    <div>
      <Banner title={title} bgImage={bgImage} />

      <div className='grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-350 mx-auto px-10'>
        {renderProduct}
      </div>
    </div>
  )
}

export default CategoryPage
