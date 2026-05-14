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
        <section id="home">
          <Home />
        </section>
        <section id="about">
          <Title subTitle="Get to know more" title="About Me"/>
          <About/>
        </section>
        <section id="experience">
          <Title subTitle="Explore my" title="Experience"/>
          <Techstack/>
        </section>
      </div>
      <section id="projects">
        <Title subTitle="Browsed My Recent" title="Projects"/>
        <Projects/>
      </section>
      <section id="contact">
        <Title subTitle="Get in Touch" title="Contact me"/>
        <Contact/>
      </section>
      <Footer/>
      
    </div>
  )
}

export default App
