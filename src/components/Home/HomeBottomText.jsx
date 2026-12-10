import { Link } from "react-router";

const HomeBottomText = () => {
  return (
    <div className="font-lausanne font-semibold flex items-center justify-center gap-8 mb-2">
      <div className="border-2 leading-tight border-white hover:border-[#d3fd50] hover:text-[#d3fd50] rounded-full transition-all px-6 pt-2 uppercase">
        <Link className="lg:text-7xl" to="/projects">
          Projects
        </Link>
      </div>
      <div className="border-2 leading-tight border-white hover:border-[#d3fd50] hover:text-[#d3fd50] rounded-full transition-all px-6 pt-2 uppercase">
        <Link className="lg:text-7xl" to="/agence">
          Agence
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
