import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-lausanne font-semibold px-2 text-center select-none">
      <div className="text-[11vw] sm:text-[9.5vw] uppercase leading-[9.8vw] sm:leading-[8.2vw]">
        L'étincelle
      </div>
      <div className="flex items-center justify-center text-[11vw] sm:text-[9.5vw] uppercase leading-[9.8vw] sm:leading-[8.2vw]">
        qui
        <div className="h-[8.5vw] sm:h-[7vw] lg:h-[6.5vw] w-[19vw] sm:w-[16vw] lg:w-[15vw] mx-1.5 sm:mx-2 -mt-1 sm:-mt-2 lg:-mt-3 rounded-full overflow-hidden shrink-0">
          <Video />
        </div>
        génère
      </div>
      <div className="text-[11vw] sm:text-[9.5vw] uppercase leading-[9.8vw] sm:leading-[8.2vw]">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
