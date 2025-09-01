import React, { useState } from 'react'
import { FaGithub } from "react-icons/fa";
import Footer from './Footer';
import { TiThMenu } from "react-icons/ti";
import { Link } from 'react-router-dom';
// import emp  from 'empmgnt.png';
// import todo  from 'todo.png';
// import eduhub  from 'eduhub.png';
// import souls  from 'souls.png';
// import infant  from 'ecmrce.png';
// import furniture  from 'furni.png';
// import books  from 'bookstore.png';


function Projects() {
  const [clickStatus, setClickStatus] = useState(false)
  return (
    <>
      <div className='bg-center bg-cover justify-center w-full h-full' style={{ backgroundImage: "url('https://images.pexels.com/photos/986774/pexels-photo-986774.jpeg')" }}>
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
          <h1 className='text-5xl  text-red-600 mb-6 text-center'>Projects</h1>
          <div className='grid md:grid-cols-[4fr_6fr] mt-20 m-5 p-10' >
            <div>
              <img className='w-100 h-60' src="/empmgnt.png" alt="" />
            </div>
            <div className='text-white'>
              <h1 className='text-2xl text-red-600 font-bold'>EMPLOYEE MANAGEMENT SYSTEM</h1>
              <p className='text-xl'>Employee Management System Website using HTML,CSS and React with CRED operations</p>
              <p>It shows the details of the Employees and company </p>

              <button className='bg-red-600 px-4 py-2 rounded-2xl mt-4'><a href="https://employee-frontend-sigma.vercel.app/">Visit</a></button>
              <div className='flex items-center mt-5 gap-4'>
                <FaGithub className='text-xl' />
                <span className='text-xl'><a href="https://github.com/Amalr12/employee-frontend.git">Amalr12</a></span>
              </div>
            </div>
          </div>
          <div className='grid  md:grid-cols-[4fr_6fr] mt-20 m-5 p-10'>
            <div>
              <img className='w-100 h-60' src="/todo.png" alt="" />
            </div>
            <div className='text-white'>
              <h1 className='text-2xl text-red-600 font-bold'>TODO App</h1>
              <p className='text-xl'>A ToDo Website  using HTML,CSS and React with CRED operations</p>
              <button className='bg-red-600 px-4 py-2 rounded-2xl mt-4'><a href="https://todo-frontend-lime-ten.vercel.app/">Visit</a></button>
              <div className='flex items-center mt-5 gap-4'>
                <FaGithub className='text-xl' />
                <span className='text-xl'><a href="https://github.com/Amalr12/todo-frontend.git">Amalr12</a></span>
              </div>
            </div>
          </div>
          <div className='grid  md:grid-cols-[4fr_6fr] mt-20 m-5 p-10'>
            <div>
              <img className='w-100 h-60' src="/eduhub.png" alt="" />
            </div>
            <div className='text-white'>
              <h1 className='text-2xl text-red-600 font-bold'>EDUHUB</h1>
              <p className='text-xl'>E-Learning Platform for selling courses using HTML,CSS and React</p>
              <button className='bg-red-600 px-4 py-2 rounded-2xl mt-4'><a href="">Visit</a></button>
              <div className='flex items-center mt-5 gap-4'>
                <FaGithub className='text-xl' />
                <span className='text-xl'><a href="https://github.com/Amalr12/bootstrap-infant-world.git">Amalr12</a></span>
              </div>
            </div>
          </div>
          <div className='grid  md:grid-cols-[4fr_6fr] mt-20 m-5 p-10'>
            <div>
              <img className='w-100 h-60' src="/souls.png" alt="" />
            </div>
            <div className='text-white'>
              <h1 className='text-2xl text-red-600 font-bold'>SOUL ROUTES</h1>
              <p className='text-xl'>Travel Agency Website using HTML,CSS and BOOTSTRAP</p>
              <button className='bg-red-600 px-4 py-2 rounded-2xl mt-4'><a href="https://travel-agency-project-theta.vercel.app/">Visit</a></button>
              <div className='flex items-center mt-5 gap-4'>
                <FaGithub className='text-xl' />
                <span className='text-xl'><a href="https://github.com/Amalr12/travel-agency-project.git">Amalr12</a></span>
              </div>
            </div>
          </div>



          <div className='grid  md:grid-cols-[4fr_6fr] mt-20 m-5 p-10'>
            <div>
              <img className='w-100 h-60' src="/ecmrce.png" alt="" />
            </div>
            <div className='text-white'>
              <h1 className='text-2xl text-red-600 font-bold'>INFANT WORLD</h1>
              <p className='text-xl'>E-Commerce Baby & Mom care Website Using HTML, CSS & Bootstrap</p>
              <button className='bg-red-600 px-4 py-2 rounded-2xl mt-4'><a href="https://amalr12.github.io/bootstrap-infant-world/">Visit</a></button>
              <div className='flex items-center mt-5 gap-4'>
                <FaGithub className='text-xl' />
                <span className='text-xl'><a href="https://github.com/Amalr12/bootstrap-infant-world.git">Amalr12</a></span>
              </div>

            </div>
          </div>

          <div className='grid  md:grid-cols-[4fr_6fr] mt-20 m-5 p-10'>
            <div>
              <img className='w-100 h-60' src="/furni.png" alt="" />
            </div>
            <div className='text-white'>
              <h1 className='text-2xl text-red-600 font-bold'>FURNICOM FURNITURE</h1>
              <p className='text-xl'>Furniture Website Using HTML, CSS & Bootstrap</p>
              <button className='bg-red-600 px-4 py-2 rounded-2xl mt-4'><a href="https://amalr12.github.io/furniture-website-/">Visit</a></button>
              <div className='flex items-center mt-5 gap-4'>
                <FaGithub className='text-xl' />
                <span className='text-xl'><a href="https://github.com/Amalr12/furniture-website-.git">Amalr12</a></span>
              </div>

            </div>
          </div>
          <div className='grid  md:grid-cols-[4fr_6fr] mt-20 m-5 p-10'>
            <div>
              <img className='w-100 h-60' src="/bookstore.png" alt="" />
            </div>
            <div className='text-white'>
              <h1 className='text-2xl text-red-600 font-bold'>ONLINE BOOKSTORE</h1>
              <p className='text-xl'>Online Selling Bookstore Website Using HTML, CSS </p>
              <button className='bg-red-600 px-4 py-2 rounded-2xl mt-4'><a href="https://amalr12.github.io/bootstrap-infant-world/">Visit</a></button>
              <div className='flex items-center mt-5 gap-4'>
                <FaGithub className='text-xl' />
                <span className='text-xl'><a href="https://github.com/Amalr12/bootstrap-infant-world.git">Amalr12</a></span>
              </div>

            </div>
          </div>
        </section>

        <Footer />

      </div>


    </>
  )
}

export default Projects