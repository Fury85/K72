import Video from "../components/Home/Video";
import HomeHeroText from "../components/Home/HomeHeroText";
import HomeBottomText from "../components/Home/HomeBottomText";
import HomeSideText from "../components/Home/HomeSideText";

const Home = () => {
  return (
    <div className="relative w-full h-dvh overflow-hidden">
      <div className="h-dvh w-full fixed inset-0">
        <Video />
      </div>

      <div className="h-dvh w-full relative flex flex-col justify-between pt-14 sm:pt-16 lg:pt-3 pb-3 sm:pb-4">
        <div className="my-auto flex flex-col justify-center">
          <HomeHeroText />
          <HomeSideText />
        </div>

        <HomeBottomText />
      </div>
    </div>
  );
};

export default Home;
