const ProjectCard = ({ image1, image2 }) => {
  return (
    <>
      <div className="group relative w-full sm:w-1/2 h-[280px] sm:h-full rounded-2xl sm:rounded-none hover:rounded-[32px] lg:hover:rounded-[45px] transition-all duration-500 ease-out overflow-hidden cursor-pointer">
        <img
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          src={image1}
          alt="Projet"
        />
        <div className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 absolute inset-0 flex items-center justify-center bg-black/25 lg:bg-black/20 transition-opacity duration-300">
          <h2 className="font-lausanne font-semibold text-white border-2 border-white text-base sm:text-xl lg:text-3xl xl:text-5xl rounded-full uppercase px-4 sm:px-6 pt-1.5 pb-1 text-center tracking-wide">
            Voir Le Projet
          </h2>
        </div>
      </div>

      <div className="group relative w-full sm:w-1/2 h-[280px] sm:h-full rounded-2xl sm:rounded-none hover:rounded-[32px] lg:hover:rounded-[45px] transition-all duration-500 ease-out overflow-hidden cursor-pointer">
        <img
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          src={image2}
          alt="Projet"
        />
        <div className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 absolute inset-0 flex items-center justify-center bg-black/25 lg:bg-black/20 transition-opacity duration-300">
          <h2 className="font-lausanne font-semibold text-white border-2 border-white text-base sm:text-xl lg:text-3xl xl:text-5xl rounded-full uppercase px-4 sm:px-6 pt-1.5 pb-1 text-center tracking-wide">
            Voir Le Projet
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
