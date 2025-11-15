import React from 'react'
import './Hero.css'
import  profile_img from '../../assets/vishesh.jpg'
import { Link } from 'react-scroll'
const Hero = () => {
  
  const handleResumeDownload = () => {
    // Path to your resume file
    const resumeUrl = "https://drive.google.com/uc?export=download&id=1Oyy_48qIRP6TGRWhfE0VBXkAMx5qAXmF"; // Update with your actual file path

    // Create a temporary anchor element
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Vishesh_Pal_Resume.pdf"; // Update with the desired file name
    link.click();
  };
  return (
    <div id='home' className='hero'>

        <img src={profile_img} alt="" />

        <h1> <span>I'm Vishesh Pal ,</span>  full stack developer </h1>
        <p>Passionate Full Stack Developer skilled in building dynamic, scalable web applications with expertise in modern front-end and back-end technologies.</p>
         
         <div className='hero-action'>
            <div className="hero-connect"> 
              <Link
                        to="contact"
                        spy={true}
                        smooth={true}
                        offset={-50}
                        duration={500}
                        className="anchor-link">
                      Connect with me </Link>
              </div>
            <div onClick={handleResumeDownload} className="hero-resume">My resume</div>

         </div>
      
    </div>
  )
}

export default Hero
//https://drive.google.com/file/d/1Oyy_48qIRP6TGRWhfE0VBXkAMx5qAXmF/view?usp=drive_link