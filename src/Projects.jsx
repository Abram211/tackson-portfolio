
const Projects = () => {
  const projects = [
    { title: "Project One" },
    { title: "Project Two" },
    { title: "Project Three" }
  ];

  const buttonBaseClasses = "py-1 px-3 rounded-4xl border-2 transition-all duration-300 cursor-pointer";
  const githubClasses = `${buttonBaseClasses} bg-black text-white border-transparent hover:bg-white hover:border-gray-300 hover:text-black`;
  const demoClasses = `${buttonBaseClasses} bg-white border-gray-300 text-black hover:bg-black hover:text-white hover:border-black`;

  return (
    <div className="flex justify-center gap-2">
      {projects.map((project, index) => (
        <div key={index} className="card w-[400px] h-[300px] flex flex-col items-center justify-center border-2 border-gray-300 rounded-xl">
          <div className="w-[80%] h-[200px] border rounded-lg">
            <img src="" alt="" />
          </div>
          <p className="text-2xl">{project.title}</p>
          <div className="links flex gap-5">
            <button className={githubClasses}>Github</button>
            <button className={demoClasses}>Live Demo</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;
