import About from './About'
import './App.css'
import Contact from './Contact'
import Footer from './Footer'
import Home from './Home'
import Navbar from './Navbar'
import Projects from './Projects'
import Techstack from './Techstack'
import Title from './Title'

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <div className="container">
        <Home />
        <Title subTitle="Get to know more" title="About Me"/>
        <About/>
        <Title subTitle="Explore my" title="Experience"/>
        <Techstack/>
      </div>
      <Title subTitle="Browsed My Recent" title="Projects"/>
      <Projects/>
      <Title subTitle="Get in Touch" title="Contact me"/>
      <Contact/>
      <Footer/>
      
    </div>
  )
}

export default App
