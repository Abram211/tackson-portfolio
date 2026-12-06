import checkmark from "./assets/checkmark.png";

const frontendSkills = [
  { name: "HTML", level: "Experience" },
  { name: "CSS", level: "Experience" },
  { name: "JS", level: "Basic" },
  { name: "React", level: "Intermediate" },
  { name: "Tailwindcss", level: "Intermediate" },
];

const backendSkills = [
  { name: "Java", level: "Intermediate" },
  { name: "Springboot", level: "Intermediate" },
  { name: "MySql", level: "Intermediate" },
  { name: "Postgresql", level: "Basic" },
  { name: "MongoDB", level: "Basic" },
  { name: "Git", level: "Intermediate" },
  { name: "Docker", level: "Basic" },
];

const SkillItem = ({ name, level }) => (
  <article className="flex items-center gap-3">
    <img
      src={checkmark}
      alt="check"
      className="w-[18px] h-[18px] mt-1 object-contain"
    />
    <div>
      <h3 className="font-semibold">{name}</h3>
      <p className="text-sm text-gray-500">{level}</p>
    </div>
  </article>
);

const SkillCard = ({ title, skills }) => (
  <div className="w-full md:w-[45%] border-[2px] border-gray-300 rounded-xl p-8">
    <h2 className="text-xl font-bold text-center mb-8">{title}</h2>
    <div className="grid grid-cols-2 gap-x-10 gap-y-6">
      {skills.map((skill, index) => (
        <SkillItem key={index} {...skill} />
      ))}
    </div>
  </div>
);

const Techstack = () => {
  return (
    <section className="flex flex-col items-center gap-10 px-6">
      <div className="flex flex-col md:flex-row justify-between gap-8 w-full max-w-6xl">
        <SkillCard title="Frontend Development" skills={frontendSkills} />
        <SkillCard title="Backend Development" skills={backendSkills} />
      </div>
    </section>
  );
};

export default Techstack;
