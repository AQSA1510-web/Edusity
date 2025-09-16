import React from 'react'
import './About.css'
import about_img from '../../assets/edusity_assets/about.png'
import play_icon from '../../assets/edusity_assets/play-icon.png'


const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img'/>
            <img src={play_icon} alt="" className='play-icon' onClick={()=>{setPlayState(true)}}/>
        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>Our university is committed to providing high-quality education, 
            fostering innovation, and preparing students to meet the challenges of a
            rapidly changing world. With a strong emphasis on academic excellence and research,
            we empower learners to become future leaders, entrepreneurs, and global citizens.</p>
            <p>We offer a wide range of programs across diverse disciplines, guided by experienced
            faculty members who are dedicated to mentoring and inspiring students. Our curriculum 
            combines theoretical knowledge with practical learning, ensuring graduates are well-prepared 
            for both local and international opportunities.</p>
        </div>
      
    </div>
  )
}

export default About
