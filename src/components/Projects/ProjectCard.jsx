const ProjectCard = ({ image1, image2 }) => {
  return (
    <>
      <div className="group relative w-1/2 h-full transition-all rounded-none overflow-hidden hover:rounded-[40px]">
        <img className="h-full w-full object-cover" src={image1} alt="" />
        <div className="opacity-0 absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/20 group-hover:opacity-100 transition-all">
          <h2 className="font-lausanne font-bold border-2 text-6xl rounded-full uppercase px-5 pt-2">
            Voir Le Projet
          </h2>
        </div>
      </div>

      <div className="group relative w-1/2 h-full transition-all rounded-none overflow-hidden hover:rounded-[40px]">
        <img className="h-full w-full object-cover" src={image2} alt="" />
        <div className="opacity-0 absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/20 group-hover:opacity-100 transition-all">
          <h2 className="font-lausanne font-bold border-2 text-6xl rounded-full uppercase px-5 pt-2">
            Voir Le Projet
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
