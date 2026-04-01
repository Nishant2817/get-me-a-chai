import React from 'react'

const Footer = () => {
  return (
    <footer className= 'bg-black text-white flex justify-center px-4 h-16 items-center'>
        <p className='text-center'>Copyright &copy;{new Date().getFullYear()} Get me A Chai - All right reserved</p>
    </footer>
  )
}

export default Footer