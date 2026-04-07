import reactLogo from "./assets/react.svg";
import checkmark from "./assets/checkmark.png";
import screenshot1 from "./image/Screenshot 2026-03-14 122820.png";

const Projects = () => {
  const projects = [
    {
      title: "Project One",
      image: reactLogo
    },
    {
      title: "Project Two",
      image: checkmark
    },
    {
      title: "Project Three",
      image: screenshot1
    }
  ];

  const buttonBaseClasses = "py-1 px-3 rounded-4xl border-2 transition-all duration-300 cursor-pointer";
  const githubClasses = `${buttonBaseClasses} bg-black text-white border-transparent hover:bg-white hover:border-gray-300 hover:text-black`;
  const demoClasses = `${buttonBaseClasses} bg-white border-gray-300 text-black hover:bg-black hover:text-white hover:border-black`;

  return (
    <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-2 sm:gap-4 md:gap-2 px-4 sm:px-0">
      {projects.map((project, index) => (
        <div key={index} className="card w-full sm:w-[280px] md:w-[400px] h-[280px] sm:h-[300px] md:h-[300px] flex flex-col items-center justify-center border-2 border-gray-300 rounded-xl mb-4 sm:mb-0">
          <div className="w-[90%] sm:w-[80%] h-[180px] sm:h-[200px] border rounded-lg mb-2 sm:mb-0">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover rounded-lg" />
          </div>
          <p className="text-xl sm:text-2xl mb-2 sm:mb-0">{project.title}</p>
          <div className="links flex flex-col sm:flex-row gap-3 sm:gap-5 w-full sm:w-auto justify-center">
            <button className={`${githubClasses} w-full sm:w-auto`}>Github</button>
            <button className={`${demoClasses} w-full sm:w-auto`}>Live Demo</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;
