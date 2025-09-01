import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { MdMail } from "react-icons/md";
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Contact from './Pages/Contact';
import Projects from './Pages/Projects';
import Certification from './Pages/Certification';
import Header from './Components/Header';
import Footer from './Pages/Footer';


function App() {

  return (
    <>

      {/* <div className=' relative text-center text-white  bg-no-repeat bg-cover h-screen bg-[url("https://images.pexels.com/photos/986774/pexels-photo-986774.jpeg")]'>
     <div className="grid grid-cols-[1fr_4fr] justify-center items-center  ">
      <div>
        <img className='border rounded-full object-cover md:w-60 md:h-60 ' src="/public/photo bg-grey.jpeg" alt="" />
      </div>
      <div>
        <h1 className='text-6xl '> AMALDAS P R</h1>
      <h1 className='text-2xl'>FULL STACK WEB DEVELOPER</h1>
      </div>

     </div>
      

     </div> */}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/projects' element={<Projects/>} />
        <Route path='/certifications' element={<Certification />} />
        <Route path='/header' element={<Header />} />
           <Route path='/footer' element={<Footer/>} />
        

      </Routes>

    </>
  )
}

export default App
