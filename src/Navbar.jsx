import React, { useState, useEffect } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className={`h-[60px] flex items-center justify-center w-full sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-gray-200'}`}>
      <nav className="flex justify-between items-center w-[90%] m-auto">
        <div className="logo font-bold text-lg">Tackson</div>

        {/* Desktop Navigation */}
        <ul className='hidden md:flex gap-10'>
          <li><a href="#home" className='cursor-pointer hover:text-blue-600 transition-colors duration-300'>Home</a></li>
          <li><a href="#about" className='cursor-pointer hover:text-blue-600 transition-colors duration-300'>About</a></li>
          <li><a href="#experience" className='cursor-pointer hover:text-blue-600 transition-colors duration-300'>Experience</a></li>
          <li><a href="#projects" className='cursor-pointer hover:text-blue-600 transition-colors duration-300'>Project</a></li>
          <li><a href="#contact" className='cursor-pointer hover:text-blue-600 transition-colors duration-300'>Contact</a></li>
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
      <div className={`md:hidden absolute top-full left-0 w-full shadow-lg transition-all duration-300 ${isScrolled ? 'bg-white' : 'bg-gray-200'} ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <ul className='flex flex-col items-center py-4 space-y-4'>
          <li><a href="#about" className='cursor-pointer hover:text-blue-600 transition-colors duration-300 py-2 block' onClick={toggleMenu}>About</a></li>
          <li><a href="#experience" className='cursor-pointer hover:text-blue-600 transition-colors duration-300 py-2 block' onClick={toggleMenu}>Experience</a></li>
          <li><a href="#projects" className='cursor-pointer hover:text-blue-600 transition-colors duration-300 py-2 block' onClick={toggleMenu}>Project</a></li>
          <li><a href="#contact" className='cursor-pointer hover:text-blue-600 transition-colors duration-300 py-2 block' onClick={toggleMenu}>Contact</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
