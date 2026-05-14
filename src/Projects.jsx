import { useState } from "react";
import crud from "./image/spring crud with name.png";
import basicauth from "./image/spring auth with name.png";
import springSecurity from "./image/springSecurity.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Skeleton from "./Skeleton";

const Projects = () => {
  const [imageLoadingStates, setImageLoadingStates] = useState({});

  const handleImageLoad = (index) => {
    setImageLoadingStates(prev => ({ ...prev, [index]: true }));
  };
  const projects = [
    {
      title: "Project One",
      image: crud
    },
    {
      title: "Project Two",
      image: springSecurity
    },
    {
      title: "Project Three",
      image: basicauth
    }
  ];

  const buttonBaseClasses = "py-1 px-3 rounded-4xl border-2 transition-all duration-300 cursor-pointer";
  const githubClasses = `${buttonBaseClasses} bg-black text-white border-transparent hover:bg-white hover:border-gray-300 hover:text-black`;
  const demoClasses = `${buttonBaseClasses} bg-white border-gray-300 text-black hover:bg-black hover:text-white hover:border-black`;

  return (
    <div className="px-4 sm:px-0 w-[95%] m-auto">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={24}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
        }}
        className="py-6"
      >
        {projects.map((project, index) => (
          <SwiperSlide key={index}>
            <div className="card w-full h-[320px] sm:h-[340px] flex flex-col items-center justify-center border-2 border-gray-300 rounded-xl p-4">
              <div className="w-full h-[180px] sm:h-[200px] border rounded-lg overflow-hidden mb-4 relative">
                {!imageLoadingStates[index] && (
                  <Skeleton width="w-full" height="h-full" />
                )}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                  onLoad={() => handleImageLoad(index)}
                  style={{ display: imageLoadingStates[index] ? "block" : "none" }}
                />
              </div>
              <p className="text-xl sm:text-2xl mb-3 text-center">{project.title}</p>
              <div className="links flex flex-col sm:flex-row gap-3 sm:gap-5 w-full sm:w-auto justify-center">
                <button className={`${githubClasses} w-full sm:w-auto`}>Github</button>
                <button className={`${demoClasses} w-full sm:w-auto`}>Live Demo</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Projects;
