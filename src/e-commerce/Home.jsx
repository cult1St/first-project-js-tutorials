import React from 'react'
import Header from './components/Header';
import Footer from './components/Footer';

import './Home.css';
import Hero from './components/home/Hero';
import Categories from './components/home/Categories';
import Products from './components/home/Products';
import Banner from './components/home/Banner';
import Testimonials from './components/home/Testimonials';
import Newsletter from './components/home/Newsletter';

const Home = () => {
  return (
    <>
      <Header />

      {/* HERO */}
      <Hero />
      {/* CATEGORIES */}
      <Categories />
      {/* FEATURED PRODUCTS */}
      <Products />
      {/* DEAL BANNER */}
      <Banner />
      {/* TESTIMONIALS */}
      <Testimonials />
      {/* NEWSLETTER */}
      <Newsletter />


      <Footer />
    </>
  )
}

export default Home