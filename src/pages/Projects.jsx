import React from "react";

const Projects = () => {
  return (
    <div>
      <div className="font-lausanne font-extrabold uppercase bg-amber-500 pt-80 pl-2">
        <h2 className="text-[13vw] text-black relative">
          Projets
          <sup className="font-lausanne font-bold text-[2vw] absolute top-20">
            17
          </sup>
        </h2>
      </div>

      <div className="-mt-20">
        <div className="w-full h-60 flex gap-2 px-3 py-1">
          <div className="w-1/2 h-full bg-blue-500"></div>
          <div className="w-1/2 h-full bg-pink-500"></div>
        </div>

        <div className="w-full h-60 flex gap-2 px-3 py-1">
          <div className="w-1/2 h-full bg-blue-500"></div>
          <div className="w-1/2 h-full bg-pink-500"></div>
        </div>

        <div className="w-full h-60 flex gap-2 px-3 py-1">
          <div className="w-1/2 h-full bg-blue-500"></div>
          <div className="w-1/2 h-full bg-pink-500"></div>
        </div>

        <div className="w-full h-60 flex gap-2 px-3 py-1">
          <div className="w-1/2 h-full bg-blue-500"></div>
          <div className="w-1/2 h-full bg-pink-500"></div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
