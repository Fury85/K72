import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import ProjectCard from "../components/Projects/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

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
  const listRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isTablet: "(min-width: 768px) and (max-width: 1023px)",
          isDesktop: "(min-width: 1024px)",
        },
        (context) => {
          const { isMobile, isTablet } = context.conditions;
          const small = isMobile ? 140 : isTablet ? 200 : 260;
          const big = isMobile ? 260 : isTablet ? 380 : 600;
          const cardsStacked = isMobile ? 2 : 1;

          gsap.utils.toArray(".project-row").forEach((row, i) => {
            const pushedBy = i * (big - small) * cardsStacked;

            gsap.fromTo(
              row.children,
              { height: small },
              {
                height: big,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: `top+=${pushedBy} 95%`,
                  end: `top+=${pushedBy} 45%`,
                  scrub: true,
                },
              },
            );
          });
        },
      );
    },
    { scope: listRef },
  );

  return (
    <div className="min-h-screen bg-white pb-[45vh]">
      <div className="font-lausanne font-extrabold uppercase pt-60 sm:pt-48 lg:pt-90 px-3">
        <h2 className="text-[18vw] md:text-[13vw] leading-none text-black">
          Projets
        </h2>
      </div>

      <div ref={listRef} className="mt-4">
        {projects.map((item) => (
          <div
            key={item.image1}
            className="project-row flex flex-col md:flex-row md:items-start gap-2 px-3 py-1"
          >
            <ProjectCard image1={item.image1} image2={item.image2} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
