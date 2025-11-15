import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import  profile_img from '../../assets/vishesh.jpg'
 

const About = () => {
  return (
    <div  id='about' className='about'>
         
         <div className="about-title">
            <h1>About Me</h1>
            <img src={theme_pattern} alt="" />
         </div>

         <div className="about-sections">
            <div className="about-left">
                <img src={profile_img} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I am a dedicated Full Stack Developer with a strong passion for crafting seamless user experiences and robust backend solutions. With a knack for problem-solving and a continuous drive for learning, I aim to build innovative and impactful web applications.</p>
                    <p>Combining creativity and technical expertise, I specialize in developing end-to-end web solutions that are efficient and user-friendly. My journey in web development is fueled by curiosity and a commitment to excellence in every project I undertake.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p> <hr style={{width : "50%"}}/></div>
                    <div className="about-skill"><p>React JS & JavaScript</p> <hr style={{width : "70%"}}/></div>
                    <div className="about-skill"><p>Node JS & Express JS</p> <hr style={{width : "60%"}}/></div>
                    <div className="about-skill"><p>C++ & DSA</p> <hr style={{width : "50%"}}/></div>

                </div>
            </div>
         </div>
         <div className="about-achievements">
            <div className="about-achievement">
                <h1>10+</h1>
                <p>PROJECTS OF EXPERIENCE </p>
            </div>
            <hr />
            <div className="about-achievement">
                <h1>1 MO</h1>
                <p> OF  INTERNSHIP EXPERIENCE </p>
            </div>
            <hr />
            <div className="about-achievement">
                <h1>3+</h1>
                <p>PROGRAMING LANGUAGE ( C++ , JAVA , C ) </p>
            </div>
         </div>
    </div>
  )
}

export default About
