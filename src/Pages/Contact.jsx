import React, { useState } from 'react'
import { TiThMenu } from "react-icons/ti";
import { FaRegUser } from "react-icons/fa";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { MdMail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa6";
import Footer from './Footer';
import { Link } from 'react-router-dom';

function Contact() {
  const [clickStatus, setClickStatus] = useState(false)
  return (
    <>
      <div className='bg-center bg-cover justify-center w-full h-180' style={{ backgroundImage: "url('https://images.pexels.com/photos/986774/pexels-photo-986774.jpeg')" }}>


        {/* Overlay (optional for dark effect) */}
        <div className="absolute inset-0"></div>
        <nav className="fixed top-0 left-0 w-full bg-black text-white py-4 z-50">
                 <div className='flex  space-x-8'>
                   <span onClick={() => setClickStatus(!clickStatus)}><TiThMenu className='text-white text-3xl md:hidden' /></span>
       
       
                 </div>
                 <div className={clickStatus ? "block space-y-4 text-center text-white text-xl md:flex md:space-y-0 md:space-x-10 md:justify-center"
                   : "hidden md:flex md:space-x-10 md:justify-center text-white text-2xl"}>
                   <Link to={"/"} ><a href="#home" className="text-white block md:block">Home</a></Link>
                   <Link to={"/"} > <a href="#about" className="text-white block md:block">About</a></Link>
                   <Link to={"/"} ><a href="#skills" className="text-white block md:block">Skills</a></Link>
                   <Link to={"/contact"}> <a href="#contact " className="text-white block md:block">Contact</a></Link>
                   <Link to={"/Projects"} ><a href="#project" className="text-white block md:block">Projects</a></Link>
                 </div>
               </nav>

        <section className='pt-24 px-6'>
          <h1 className='text-red-600 text-5xl text-center p-20 '>Contact</h1>
        <div className='grid md:grid-cols-3 '>
          <div></div>
          <div className='text-white '>
            <div className='flex items-center mt-5 gap-4 font-bold'>
              <FaRegUser />
              <span className='text-xl '>AMALDAS P R</span>
            </div>
            <div className='flex items-center mt-5 gap-4'>
              <FaPhoneVolume />
              <span className='text-xl'>+91 8848446731</span>
            </div>
            <div className='flex items-center mt-5 gap-4'>
              <MdMail />
              <span className='text-xl'>amaldaspr12@gmailcom</span>
            </div>
            <div className='flex items-center mt-5 gap-4'>
              <FaGithub />
              <span className='text-xl'><a href="https://github.com/Amalr12">Amalr12</a></span>
            </div>
            <div className='flex items-center mt-5 gap-4'>
              <FaLinkedin />
              <span className='text-xl'><a href="https://www.linkedin.com/in/amal-r-padayattil/">AMAL R</a></span>
            </div>
          </div>
          <div></div>
        </div>

        </section>
      </div>
      <Footer />
    </>
  )
}

export default Contact