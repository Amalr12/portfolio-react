import React, { useState } from 'react'
import { TiThMenu } from "react-icons/ti";
import { FaRegUser } from "react-icons/fa";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { MdMail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa6";
import Footer from './Footer';
import { Link } from 'react-router-dom';
// import photo  from '...';
// import sitpic  from 'mypicstand.jpeg';


function Home() {
    const [clickStatus, setClickStatus] = useState(false)

    return (
        <>


            <div
                className="relative h-screen bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: "url('https://images.pexels.com/photos/986774/pexels-photo-986774.jpeg')" }}
            >

                {/* Overlay (optional for dark effect) */}
                <div className="absolute inset-0 bg-black/50"></div>
               <nav className="fixed top-0 left-0 w-full bg-black text-white py-4 z-50">
                        <div className='flex  space-x-8'>
                          <span onClick={() => setClickStatus(!clickStatus)}><TiThMenu className='text-white text-3xl md:hidden' /></span>
              
              
                        </div>
                        <div className={clickStatus ? "block space-y-4 text-center text-white text-xl md:flex md:space-y-0 md:space-x-10 md:justify-center"
                          : "hidden md:flex md:space-x-10 md:justify-center text-white text-2xl"}>
                          <Link to={"/"} ><a href="#home" className="text-white block md:block">Home</a></Link>
                           <a href="#about" className="text-white block md:block">About</a>
                          <a href="#skills" className="text-white block md:block">Skills</a>
                          <Link to={"/contact"}> <a href="#contact " className="text-white block md:block">Contact</a></Link>
                          <Link to={"/Projects"} ><a href="#project" className="text-white block md:block">Projects</a></Link>
                        </div>
                      </nav>

                {/* Content */}
                <div className="relative text-center flex flex-col-2 items-center gap-10 justify-between">
                    {/* Profile Image */}
                    <div>
                        <img
                        
                            src="/bggraypic.jpeg"
                            alt="Profile"
                            className="w-60 md:h-60 rounded-full border-4"
                        />
                    </div>

                    {/* Title */}
                    <div className='py-3'>
                        <h1 className="mt-4 sm:text-6xl  text-white mb-5">AMALDAS P R</h1>
                        <p className="md:text-lg text-white ">FULL STACK WEB DEVELOPER</p>

                        <p className="md:text-lg text-white mb-5">This is My Official Portfolio Website</p>
                        <a className="bg-red-600 px-3 py-3 rounded-2xl text-semibold " download href="public/Amaldas CV (1).pdf">DOWNLOAD CV</a>

                    </div>
                </div>



            </div>
            {/* aboout */}
            <div id='about' className="p-10  h-full bg-cover bg-center " style={{ backgroundImage: "url('https://images.pexels.com/photos/986774/pexels-photo-986774.jpeg')" }}>
                <div className="grid md:grid-cols-2 gap-10">

                    <div className='mt-10'>
                        <img className='h-full w-full opacity-30' src="/mypicsit.jpeg" alt="" />
                    </div>
                    <div className='text-white mt-10 '>
                        <h1 className='font-bold text-4xl'>ABOUT</h1>
                        <div className='w-30 bg-red-600 h-1'></div>
                        <h1 className='mt-3 text-4xl text-red-500'>Introduction</h1>
                        <p className='text-white text-xl text-justify'>I'm  graduated in Electronics and Communication engineering from APJ ABDUL KALAM Technological University on 2019. After completing my graduation i joined a company as a Resident
                            Engineer for Reserve Bank of India, Kochi.
                            I am passionate about building innovating web applications and solving real-world problems with technology. <br />
                            My Jounrney in to web development is began from Luminar technolab software institute on
                            April
                            2025. I have a basic knowledge about the web development using HTML, CSS, Bootstrap,
                            Tailwind,JavaScript and React.My career goal is to become a skilled Full Stack Developer and work on scalable appliations that make a differece. </p>

                        <div className='flex items-center mt-5 gap-4'>
                            <FaRegUser />
                            <span className='text-xl'>AMALDAS P R</span>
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
                    <div>

                    </div>
                </div>
                {/* Skills */}

            </div>
            {/* skills */}
            <div id='skills' className='bg-black text-white p-5'>
                <div className='mt-10'>
                    <h1 className='text-4xl text-center font-bold'>Skills</h1>
                    <h1 className='text-3xl text-center font-bold text-red-500'>My Skills</h1>
                </div>
                <div className='grid md:grid-cols-[4fr_6fr] mt-5 m-5'>
                    <div className='ms-10'>
                        <img className='w-60 h-50' src="https://thumbs.dreamstime.com/b/html-logo-editorial-illustrative-white-background-eps-download-vector-jpeg-banner-html-logo-editorial-illustrative-white-208329416.jpg" alt="" />
                    </div>
                    <div className="m-4 sm:m-6 md:m-10 bg-gray-500 relative p-3 ">
                        {/* Header */}
                        <div className="flex justify-between items-center">
                            <h1 className="text-lg sm:text-xl md:text-3xl font-bold">HTML</h1>
                            <span className="text-lg sm:text-xl md:text-3xl font-bold">95%</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-4 relative">
                            <div className="w-full bg-black h-2 rounded-2xl"></div>
                            <div className="absolute top-0 left-0 h-2 rounded-2xl bg-red-600 w-[95%]"></div>
                        </div>
                    </div>
                </div>
                <div className='grid md:grid-cols-[4fr_6fr] mt-5 m-5'>
                    <div className='ms-10'>
                        <img className='w-60 h-50' src="https://static.vecteezy.com/system/resources/previews/001/416/680/non_2x/css3-emblem-blue-shield-and-white-text-vector.jpg" alt="" />
                    </div>
                    <div className='m-4 sm:m-6 md:m-10 bg-gray-500 relative p-3'>
                        <div className='flex justify-between '>
                            <h1 className='text-lg sm:text-xl md:text-3xl font-bold'>CSS</h1>
                            <span className='text-lg sm:text-xl md:text-3xl font-bold'>95%</span>
                        </div>
                        <div className='m-3 relative'>
                            <div className="w-full bg-black h-2 rounded-2xl absolute"></div>
                            <div className="absolute top-0 left-0 h-2 rounded-2xl bg-red-600 w-[95%] " ></div>
                        </div>
                    </div>
                </div>
                <div className='grid md:grid-cols-[4fr_6fr] mt-5 m-5'>
                    <div className='ms-10'>
                        <img className='w-60 h-50' src="https://p.kindpng.com/picc/s/171-1718046_javascript-programming-language-logo-hd-png-download.png" alt="" />
                    </div>
                    <div className='m-4 sm:m-6 md:m-10 bg-gray-500 relative p-3'>
                        <div className='flex justify-between '>
                            <h1 className='text-lg sm:text-xl md:text-3xl font-bold'>JavaSript</h1>
                            <span className='text-lg sm:text-xl md:text-3xl font-bold'>90%</span>
                        </div>
                        <div className='m-3 relative'>
                            <div className="w-full bg-black h-2 rounded-2xl absolute"></div>
                            <div className="absolute top-0 left-0 h-2 rounded-2xl bg-red-600 w-[90%]" ></div>
                        </div>
                    </div>
                </div>
                <div className='grid md:grid-cols-[4fr_6fr] mt-5 m-5 '>
                    <div className='ms-10'>
                        <img className='w-60 h-50' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa7ECW4xHgJyeIQexegqGhxgHGknkobmD0xA&s" alt="" />
                    </div>
                    <div className='m-4 sm:m-6 md:m-10 bg-gray-500 relative p-3'>
                        <div className='flex justify-between '>
                            <h1 className='text-lg sm:text-xl md:text-3xl font-bold'>React</h1>
                            <span className='text-lg sm:text-xl md:text-3xl font-bold'>85%</span>
                        </div>
                        <div className='m-3 relative'>
                            <div className="w-full bg-black h-2 rounded-2xl absolute"></div>
                            <div className="absolute top-0 left-0 h-2 rounded-2xl bg-red-600 w-[85%] " ></div>
                        </div>
                    </div>
                </div>

            </div>
            <Footer />


        </>
    )
}

export default Home