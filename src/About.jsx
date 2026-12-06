import React, { useState } from "react";
import blue from "./image/blue.png";
import Skeleton from "./Skeleton";

const About = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section className="py-12 px-6 md:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left Image */}
        <div className="w-full md:w-1/3 relative">
          {!imageLoaded && (
            <div className="absolute w-full h-[300px] z-10">
              <Skeleton width="w-full" height="h-[300px]" />
            </div>
          )}
          <img
            src={blue}
            alt="Profile"
            className="rounded-2xl w-full h-[300px] object-cover"
            onLoad={() => setImageLoaded(true)}
            style={{ display: imageLoaded ? "block" : "none" }}
          />
        </div>

        {/* Right Content */}
        <div className="w-full md:w-2/3">
          {/* Cards */}
          <div className="flex flex-col sm:flex-row gap-6 mb-6">
            {/* Experience Card */}
            <div className="flex-1 bg-white rounded-2xl shadow-sm border-2 border-gray-300 p-6 text-center">
              <div className="text-xl mb-2">🏅</div>
              <h3 className="font-semibold text-lg">Experience</h3>
              <p className="text-gray-500 text-sm mt-1">
                2+ years <br /> Backend Development
              </p>
            </div>

            {/* Education Card */}
            <div className="flex-1 bg-white rounded-2xl shadow-sm border-2 border-gray-300 p-6 text-center">
              <div className="text-xl mb-2">👥</div>
              <h3 className="font-semibold text-lg">Education</h3>
              <p className="text-gray-500 text-sm mt-1">
                Bachelors Degree in Computer Science
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore
            omnis sapiente hic odio quod voluptates alias nobis excepturi
            perspiciatis natus voluptatem exercitationem voluptas quibusdam
            deserunt impedit libero rerum adipisci, quos nisi velit sunt!
            Quibusdam magni laborum perspiciatis, eaque quos nobis?
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
