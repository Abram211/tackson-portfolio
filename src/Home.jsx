import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Home = () => {
  return (
    <div className="home flex justify-around items-center h-[90vh]">
      <div className="image bg-blue-500 w-70 h-70 rounded-full"></div>
      <div className="description text-center w-150 h-80  m-5">
        <p>Hello, I'm</p>
        <h1 className="text-4xl font-bold">Tackson</h1>
        <h3 className="text-2xl font-bold text-gray-500">Backend Developer</h3>
        <p>I am a backend developer specializing in building robust and scalable server-side applications. Currently, I am focused on developing efficient APIs and optimizing database performance.</p>
        <div className="info mt-4">
          <button className="border-black border-2 px-4 py-2 rounded-4xl hover:bg-black hover:text-white text-xs mr-4 transition-all duration-300">Download cv</button>
          <button className="border-black bg-black text-white border-2 px-4 py-2 rounded-4xl hover:bg-transparent hover:text-black text-xs transition-all duration-300">Contact Info</button>
        </div> 
        <div className="social-link flex justify-center items-center gap-3 mt-4">
          <a href="#" className="w-8 h-8 rounded-full  flex items-center justify-center">
            <FaLinkedin className="w-full h-full" />
          </a>
          <a href="https://github.com/Abram211" className="w-8 h-8 rounded-full  flex items-center justify-center">
            <FaGithub className="w-full h-full" />
          </a>
        </div>
      </div>
    </div>
  )
}

export default Home
