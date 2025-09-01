import React from 'react'

function Header() {
  return (
    <>
    <div>
        <ul className=' "md:flex hidden justify-center text-white gap-10 text-2xl'>
            <li  className='md:mt-0 mt-2'>Home</li>
            <li  className='md:mt-0 mt-2'>About</li>
            <li  className='md:mt-0 mt-2'>Project</li>
            <li  className='md:mt-0 mt-2'>Contact</li>
        </ul>
    </div>
    </>
  )
}

export default Header