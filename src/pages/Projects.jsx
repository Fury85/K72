import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ProjectCard from "../components/Projects/ProjectCard";
import { ScrollTrigger } from "gsap/all";

const projects = [
  {
    image1: "/Img/Projects_Img/ProjectImg_1.png",
    image2: "/Img/Projects_Img/ProjectImg_2.png",
  },
  {
    image1: "/Img/Projects_Img/ProjectImg_3.png",
    image2: "/Img/Projects_Img/ProjectImg_4.png",
  },
  {
    image1: "/Img/Projects_Img/ProjectImg_5.png",
    image2: "/Img/Projects_Img/ProjectImg_6.png",
  },
  {
    image1: "/Img/Projects_Img/ProjectImg_7.png",
    image2: "/Img/Projects_Img/ProjectImg_8.png",
  },
];

const Projects = () => {
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.from(".cards", {
      height: 0,
      stagger: {
        amount: 0.5,
      },
      scrollTrigger: {
        trigger: ".card",
        start: "top 100%",
        end: "top -150%",
        scrub: true,
      },
    });
  });

  return (
    <div>
      <div className="font-lausanne font-extrabold uppercase pt-80 pl-2">
        <h2 className="text-[13vw] text-black relative">
          Projets
          <sup className="font-lausanne font-bold text-[2vw] absolute top-20">
            17
          </sup>
        </h2>
      </div>

      <div className="card -mt-20">
        {projects.map((item, index) => (
          <div className="cards w-full h-150 flex gap-2 px-3 py-1">
            <ProjectCard
              key={index}
              image1={item.image1}
              image2={item.image2}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
