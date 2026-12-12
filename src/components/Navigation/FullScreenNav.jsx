import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useContext, useRef } from "react";
import { Link } from "react-router";
import { NavbarContext } from "../../context/NavContext";

const FullScreenNav = () => {
  const fullNavLinksRef = useRef(null);
  const fullScreenRef = useRef(null);
  const tl = useRef(null);
  const [navOpen, setnavOpen] = useContext(NavbarContext);

  useGSAP(
    () => {
      const el = fullScreenRef.current;
      if (!el) return;

      gsap.set(".stairing", { height: "0%" });
      gsap.set(".link", { opacity: 0, y: -50 });
      gsap.set(".navlink", { opacity: 0 });

      tl.current = gsap.timeline({
        paused: true,
        onStart: () => {
          el.style.display = "block";
        },
        onReverseComplete: () => {
          el.style.display = "none";
        },
      });

      tl.current
        .to(".stairing", {
          height: "100%",
          duration: 0.45,
          ease: "power3.inOut",
          stagger: { amount: 0.2, from: "start" },
        })
        .to(
          ".link",
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
            stagger: { amount: 0.25, from: "start" },
          },
          "-=0.2",
        )
        .to(
          ".navlink",
          {
            opacity: 1,
            duration: 0.3,
          },
          "-=0.25",
        );
    },
    { scope: fullScreenRef },
  );

  useGSAP(() => {
    if (!tl.current) return;
    if (navOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  }, [navOpen]);

  const handleClose = () => setnavOpen(false);

  return (
    <div
      ref={fullScreenRef}
      id="fullscreennav"
      className="fullscreennav hidden fixed inset-0 h-dvh w-full overflow-x-hidden overflow-y-auto z-50"
    >
      <div className="h-dvh w-full fixed inset-0 pointer-events-none">
        <div className="h-full w-full flex items-start">
          <div className="stairing w-1/5 bg-black"></div>
          <div className="stairing w-1/5 bg-black"></div>
          <div className="stairing w-1/5 bg-black"></div>
          <div className="stairing w-1/5 bg-black"></div>
          <div className="stairing w-1/5 bg-black"></div>
        </div>
      </div>

      <div
        ref={fullNavLinksRef}
        className="relative min-h-dvh flex flex-col justify-between pb-6"
      >
        <div className="navlink flex w-full justify-between items-center p-3 sm:p-4">
          <Link to="/" onClick={handleClose}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 103 44"
              className="w-16 sm:w-20 lg:w-24 h-auto"
            >
              <path
                fill="white"
                fillRule="evenodd"
                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
              ></path>
            </svg>
          </Link>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close menu"
            className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 relative flex items-center justify-center cursor-pointer"
          >
            <span className="h-7 sm:h-9 lg:h-10 w-0.5 absolute -rotate-45 bg-white"></span>
            <span className="h-7 sm:h-9 lg:h-10 w-0.5 absolute rotate-45 bg-white"></span>
          </button>
        </div>

        <div id="all-links" className="my-auto py-2">
          {/* Link 1: Projects */}
          <Link
            to="/projects"
            onClick={handleClose}
            className="link block relative border-y border-gray-500 overflow-hidden"
          >
            <h1 className="font-lausanne font-semibold leading-[0.85] py-3 sm:py-4 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
              Projects
            </h1>
            <div className="moveLink absolute inset-0 flex items-center bg-[#D3FD50] text-black">
              <div className="moveX flex items-center gap-4 pr-4">
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/caseStudies iA_BRAND.jpg"
                  alt=""
                />
              </div>

              <div className="moveX flex items-center gap-4 pr-4">
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Tout Voir
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/caseStudies iA_BRAND.jpg"
                  alt=""
                />
              </div>
            </div>
          </Link>

          {/* Link 2: Agence */}
          <Link
            to="/agence"
            onClick={handleClose}
            className="link block relative border-b border-gray-500 overflow-hidden"
          >
            <h1 className="font-lausanne font-semibold leading-[0.85] py-3 sm:py-4 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
              Agence
            </h1>
            <div className="moveLink absolute inset-0 flex items-center bg-[#D3FD50] text-black">
              <div className="moveX flex items-center gap-4 pr-4">
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Tout Savoir
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/CAMILLE_480X640_2.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Tout Savoir
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/Isa_640X960.jpg"
                  alt=""
                />
              </div>

              <div className="moveX flex items-center gap-4 pr-4">
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Tout Savoir
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/CAMILLE_480X640_2.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Tout Savoir
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/Isa_640X960.jpg"
                  alt=""
                />
              </div>
            </div>
          </Link>

          {/* Link 3: Contact */}
          <Link
            to="/agence"
            onClick={handleClose}
            className="link block relative border-b border-gray-500 overflow-hidden"
          >
            <h1 className="font-lausanne font-semibold leading-[0.85] py-3 sm:py-4 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
              Contact
            </h1>
            <div className="moveLink absolute inset-0 flex items-center bg-[#D3FD50] text-black">
              <div className="moveX flex items-center gap-4 pr-4">
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Envoyer un fax
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Envoyer un fax
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/caseStudies iA_BRAND.jpg"
                  alt=""
                />
              </div>

              <div className="moveX flex items-center gap-4 pr-4">
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Envoyer un fax
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Pour Envoyer un fax
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/caseStudies iA_BRAND.jpg"
                  alt=""
                />
              </div>
            </div>
          </Link>

          {/* Link 4: Blogue */}
          <Link
            to="/projects"
            onClick={handleClose}
            className="link block relative border-b border-gray-500 overflow-hidden"
          >
            <h1 className="font-lausanne font-semibold leading-[0.85] py-3 sm:py-4 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
              Blogue
            </h1>
            <div className="moveLink absolute inset-0 flex items-center bg-[#D3FD50] text-black">
              <div className="moveX flex items-center gap-4 pr-4">
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Lire Les Articles
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/caseStudies iA_BRAND 2.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Lire Les Articles
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/caseStudies iA_BRAND 3.gif"
                  alt=""
                />
              </div>

              <div className="moveX flex items-center gap-4 pr-4">
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Lire Les Articles
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/caseStudies iA_BRAND 2.jpg"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-lausanne font-semibold leading-[0.85] pt-2 text-center text-4xl sm:text-6xl lg:text-[8vw] 2xl:text-[130px] uppercase">
                  Lire Les Articles
                </h2>
                <img
                  className="h-10 w-28 sm:h-14 sm:w-40 lg:h-20 lg:w-56 shrink-0 rounded-full object-cover"
                  src="/Img/caseStudies iA_BRAND 3.gif"
                  alt=""
                />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
