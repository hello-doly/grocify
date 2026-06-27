import React from 'react'

import Hero from '../Hero/Hero'
import Category from '../Category/Category'
import Values from '../Values/Values'
import Product from '../Products/Product'
import Discount from '../Discount/Discount'
import Proces from '../Process/Proces'
import Testimonials from '../Testimonials/Testimonials'
import Footer from '../Footer/Footer'

const Home = () => {
  return (
    <div>
      <Hero />
      <Category />
      <Values />
      <Product />
      <Discount />
      <Proces />
      <Testimonials />
    </div>
  )
}

export default Home
