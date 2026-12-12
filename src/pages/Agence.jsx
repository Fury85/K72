import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const imageArray = [
  "https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7",
  "https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64",
  "https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991",
  "https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2",
  "https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6",
  "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a",
  "https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847",
  "https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6",
];

const Agence = () => {
  const sectionRef = useRef(null);
  const boxRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  // saari images pehle se load, taake badalte waqt blink na ho
  useEffect(() => {
    imageArray.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useGSAP(
    () => {
      // image ko paragraph tak kitna neeche jaana hai
      const distance = () =>
        Math.max(
          0,
          textRef.current.offsetTop -
            boxRef.current.offsetTop -
            boxRef.current.offsetHeight -
            24,
        );

      gsap.to(boxRef.current, {
        y: distance,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: () => "+=" + distance(),
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(
              Math.floor(self.progress * imageArray.length),
              imageArray.length - 1,
            );
            imageRef.current.src = imageArray[index];
          },
        },
      });

      // font load hone par text ki jagah badalti hai, dobara calculate karo
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: sectionRef },
  );

  return (
    <div className="bg-white text-black">
      <div ref={sectionRef} className="relative">
        {/* image: peeche (z-0) */}
        <div
          ref={boxRef}
          className="absolute z-0 top-[30vh] left-[22vw] md:left-[30vw] lg:left-[26vw] w-[55vw] md:w-[35vw] lg:w-[18vw] aspect-[3/4] rounded-3xl overflow-hidden"
        >
          <img
            ref={imageRef}
            className="h-full w-full object-cover"
            src={imageArray[0]}
            alt=""
          />
        </div>

        {/* text: aage (z-10) */}
        <div className="relative z-10 font-lausanne pointer-events-none">
          <h1 className="pt-[55vh] text-[20vw] leading-[16vw] text-center uppercase">
            Soixan7e <br /> Douze
          </h1>

          <p
            ref={textRef}
            className="mt-[90vh] px-3 pb-20 md:pl-[40%] lg:pl-[50%] indent-[4em] md:indent-[10em] text-xl md:text-2xl lg:text-4xl"
          >
            Notre curiosité nourrit notre créativité. On reste humbles et on dit
            non aux gros egos, même le vôtre. Une marque est vivante. Elle a des
            valeurs, une personnalité, une histoire. Si on oublie ça, on peut
            faire de bons chiffres à court terme, mais on la tue à long terme.
            C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir
            des marques influentes.
          </p>
        </div>
      </div>

      <div className="h-screen"></div>
    </div>
  );
};

export default Agence;
