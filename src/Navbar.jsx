import React, { useState } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className="bg-gray-200 h-[60px] flex items-center justify-center w-full relative">
      <nav className="flex justify-between items-center w-[90%] m-auto">
        <div className="logo font-bold text-lg">Tackson</div>

        {/* Desktop Navigation */}
        <ul className='hidden md:flex gap-10'>
          <li className='cursor-pointer hover:text-blue-600 transition-colors duration-300'>About</li>
          <li className='cursor-pointer hover:text-blue-600 transition-colors duration-300'>Experience</li>
          <li className='cursor-pointer hover:text-blue-600 transition-colors duration-300'>Project</li>
          <li className='cursor-pointer hover:text-blue-600 transition-colors duration-300'>Contact</li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-gray-200 shadow-lg transition-all duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <ul className='flex flex-col items-center py-4 space-y-4'>
          <li className='cursor-pointer hover:text-blue-600 transition-colors duration-300 py-2' onClick={toggleMenu}>About</li>
          <li className='cursor-pointer hover:text-blue-600 transition-colors duration-300 py-2' onClick={toggleMenu}>Experience</li>
          <li className='cursor-pointer hover:text-blue-600 transition-colors duration-300 py-2' onClick={toggleMenu}>Project</li>
          <li className='cursor-pointer hover:text-blue-600 transition-colors duration-300 py-2' onClick={toggleMenu}>Contact</li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
