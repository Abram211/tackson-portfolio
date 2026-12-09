import React, { useState, useEffect } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDarkTheme, setIsDarkTheme] = useState(
    () => localStorage.getItem('portfolio-theme') === 'dark'
  )

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const theme = isDarkTheme ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [isDarkTheme])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className={`navbar h-[60px] flex items-center justify-center w-full sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <nav className="flex justify-between items-center w-[90%] m-auto">
        <div className="logo font-bold text-lg theme-accent">Tackson</div>

        {/* Desktop Navigation */}
        <ul className='hidden md:flex gap-10'>
          <li><a href="#home" className='theme-link cursor-pointer'>Home</a></li>
          <li><a href="#about" className='theme-link cursor-pointer'>About</a></li>
          <li><a href="#experience" className='theme-link cursor-pointer'>Experience</a></li>
          <li><a href="#projects" className='theme-link cursor-pointer'>Project</a></li>
          <li><a href="#contact" className='theme-link cursor-pointer'>Contact</a></li>
        </ul>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="theme-toggle rounded-full px-3 py-1 text-sm"
            onClick={() => setIsDarkTheme(!isDarkTheme)}
            aria-label={`Switch to ${isDarkTheme ? 'light' : 'dark'} theme`}
            aria-pressed={isDarkTheme}
          >
            {isDarkTheme ? 'Light mode' : 'Dark mode'}
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className={`menu-bar block w-6 h-0.5 transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`menu-bar block w-6 h-0.5 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`menu-bar block w-6 h-0.5 transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu md:hidden absolute top-full left-0 w-full transition-all duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <ul className='flex flex-col items-center py-4 space-y-4'>
          <li><a href="#about" className='theme-link cursor-pointer py-2 block' onClick={toggleMenu}>About</a></li>
          <li><a href="#experience" className='theme-link cursor-pointer py-2 block' onClick={toggleMenu}>Experience</a></li>
          <li><a href="#projects" className='theme-link cursor-pointer py-2 block' onClick={toggleMenu}>Project</a></li>
          <li><a href="#contact" className='theme-link cursor-pointer py-2 block' onClick={toggleMenu}>Contact</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
