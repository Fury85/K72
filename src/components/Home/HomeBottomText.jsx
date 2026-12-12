import { Link } from "react-router";

const HomeBottomText = () => {
  return (
    <div className="font-lausanne font-semibold flex items-center justify-center gap-2.5 sm:gap-5 lg:gap-8 px-3 mb-0.5 sm:mb-2">
      <Link
        to="/projects"
        className="border-3 leading-none sm:leading-tight border-white hover:border-[#d3fd50] hover:text-[#d3fd50] rounded-full transition-all px-4 sm:px-6 lg:px-8 pt-1.5 sm:pt-2 pb-1 uppercase text-lg sm:text-4xl lg:text-6xl xl:text-7xl"
      >
        Projects
      </Link>
      <Link
        to="/agence"
        className="border-3 leading-none sm:leading-tight border-white hover:border-[#d3fd50] hover:text-[#d3fd50] rounded-full transition-all px-4 sm:px-6 lg:px-8 pt-1.5 sm:pt-2 pb-1 uppercase text-lg sm:text-4xl lg:text-6xl xl:text-7xl"
      >
        Agence
      </Link>
    </div>
  );
};

export default HomeBottomText;
