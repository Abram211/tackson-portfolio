import { useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import black from "./image/black.png";
import Skeleton from "./Skeleton";

const Home = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="home flex flex-col md:flex-row justify-center md:justify-around items-center min-h-screen md:h-[90vh] px-4 md:px-0">
      <div className="image bg-blue-500 w-28 h-28 md:w-70 md:h-70 rounded-full mb-5 md:mb-0 flex items-center justify-center overflow-hidden relative">
        {!imageLoaded && (
          <div className="absolute w-full h-full z-10">
            <Skeleton width="w-full" height="h-full" className="rounded-full" />
          </div>
        )}
        <img 
          src={black} 
          alt="Profile" 
          onLoad={() => setImageLoaded(true)}
          style={{ display: imageLoaded ? "block" : "none" }}
        />
      </div>
      <div className="description text-center w-full md:w-150 h-auto md:h-80 m-0 md:m-5 max-w-md md:max-w-none">
        <p className="text-base md:text-lg text-gray-600 mb-1">Hello, I'm</p>
        <h1 className="text-3xl md:text-4xl font-bold mb-1">Tackson</h1>
        <h3 className="text-xl md:text-2xl font-bold text-gray-500 mb-3">Backend Developer</h3>
        <p className="text-sm md:text-base text-gray-600 mb-4 px-4 md:px-0">
          I am a backend developer specializing in building robust and scalable server-side applications. Currently, I am focused on developing efficient APIs and optimizing database performance.
        </p>
        <div className="info flex flex-row flex-wrap justify-center items-center gap-3 md:gap-4 mb-3">
          <button className="border-black border-2 px-5 py-2 rounded-4xl hover:bg-black hover:text-white text-sm md:text-xs transition-all duration-300">Download CV</button>
          <button className="border-black bg-black text-white border-2 px-5 py-2 rounded-4xl hover:bg-transparent hover:text-black text-sm md:text-xs transition-all duration-300">Contact Info</button>
        </div>
        <div className="social-link flex justify-center items-center gap-4 md:gap-3">
          <a href="https://linkedin.com/in/abraham-o-a8193038b" target="_blank" rel="noopener noreferrer" className="w-9 h-9 md:w-8 md:h-8 rounded-full flex items-center justify-center bg-white shadow-sm hover:bg-gray-100 transition-colors duration-300">
            <FaLinkedin className="w-5 h-5 md:w-full md:h-full text-gray-700" />
          </a>
          <a href="https://github.com/Abram211" target="_blank" rel="noopener noreferrer" className="w-9 h-9 md:w-8 md:h-8 rounded-full flex items-center justify-center bg-white shadow-sm hover:bg-gray-100 transition-colors duration-300">
            <FaGithub className="w-5 h-5 md:w-full md:h-full text-gray-700" />
          </a>
        </div>
      </div>
    </div>
  )
}

export default Home
