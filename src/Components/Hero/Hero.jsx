import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/edusity_assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
        <div className="hero-text">
        <h1>We Ensure better education for a better world</h1>
        <p>Empowering students with quality education, research opportunities,and
        a vibrant learning environment to prepare them for a successful future.</p>
        <button className='btn'>Explore more<img src={dark_arrow} alt=""/></button>
        </div>
      
    </div>
  )
}

export default Hero
