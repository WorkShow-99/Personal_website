
import { useRef ,useState,useLayoutEffect} from "react";
import type { MouseEvent as ReactMouseEvent } from "react";


import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import "./Home.css"
import Header from "./Heading/Heading";
import MenuOptions from "./MenuOptions/MenuOptions";
import MenuLayer from "./MenuOptions/MenuLayer/MenuLayer";
import HomeIntro from "../../components/HomeIntro/HomeIntro";
import SS from "./Second_Section/SS";
import IntroSection from "./Second_Section/IntroSection/IntroSection";
import ScrollDrawingLine from "./Second_Section/Scroll_line/ScrollDrawingLine";
import TextIntro from "./Second_Section/IntroSection/TextIntro";
import TextScrollReveal from "./Second_Section/TextScrollReveal/TextScrollReveal";
import BookJourney from "./Second_Section/BookJourney/BookJourney";
import RouteScrollMap from "./Second_Section/BookJourney/RouteScrollMap";


gsap.registerPlugin(useGSAP);

export default function Home() {
    const homeRef = useRef<HTMLDivElement>(null);

  const  [isOpen, setIsOpen]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(false);

function handleMenuToggle() {
    setIsOpen(!isOpen);
  };

  const mouseImages = [
  "/images/robot.png",
  "/images/python.png",
  "/images/minus.png",
  "/images/cpu.png",
  "/images/programing.png",
];

const imageIndex = useRef(0);
const lastMousePosition = useRef({
  x: 0,
  y: 0,
});

// useLayoutEffect(() => {
//   const handleMouseMove = (event: globalThis.MouseEvent) => {
//     const { clientX, clientY } = event;

//     const lastX = lastMousePosition.current.x;
//     const lastY = lastMousePosition.current.y;

//     const distance = Math.hypot(
//       clientX - lastX,
//       clientY - lastY
//     );

//     // Prevent too many images from being created
//     if (distance < 80) {
//       return;
//     }

//     lastMousePosition.current = {
//       x: clientX,
//       y: clientY,
//     };

//     const image = document.createElement("img");

//     image.src =
//       mouseImages[
//         imageIndex.current % mouseImages.length
//       ];

//     imageIndex.current += 1;

//     image.className = "mouse-follow-image";

//     document.body.appendChild(image);

//     gsap.set(image, {
//       left: clientX,
//       top: clientY,

//       xPercent: -10,
//       yPercent: -10,

//       scale: 0,

//       rotation: gsap.utils.random(-20, 20),
//     });

//     // Image appears
//     gsap.to(image, {
//       scale: gsap.utils.random(0.6, 1),

//       duration: 0.25,

//       ease: "back.out(1.7)",
//     });

//     // Image moves slightly away from cursor
//     gsap.to(image, {
//       x: gsap.utils.random(-30, 30),
//       y: gsap.utils.random(-60, -20),

//       rotation: gsap.utils.random(-35, 35),

//       duration: 0.3,

//       ease: "power2.out",
//     });

//     // Fade + disappear
//     gsap.to(image, {
//       opacity: 0,
//       scale: 0.3,

//       duration: 0.35,

//       delay: 0.45,

//       ease: "power2.in",

//       onComplete: () => {
//         image.remove();
//       },
//     });
//   };

//   window.addEventListener("mousemove", handleMouseMove);

//   return () => {
//     window.removeEventListener("mousemove", handleMouseMove);
//   };
// }, []);

  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  const { contextSafe } = useGSAP(
    () => {},
    { scope: container }
  );

  const handleMove = contextSafe(
    (event: ReactMouseEvent<HTMLButtonElement>) => {
      const element = button.current;

      if (!element) return;

      const rect = element.getBoundingClientRect();

      const offsetX =
        event.clientX - rect.left - rect.width / 2;

      const offsetY =
        event.clientY - rect.top - rect.height / 2;

      gsap.to(element, {
        x: offsetX * 0.2,
        y: offsetY * 0.2,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  );

  const handleLeave = contextSafe(() => {
    if (!button.current) return;

    gsap.to(button.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.4)",
      overwrite: "auto",
    });
  });

  return (
    <main className="home-page bg-[#f6f9ed] relative overflow-hidden" ref={homeRef}>


       <Header layer_handler={handleMenuToggle} menuOpen={isOpen} />
      <MenuLayer variant="overlay"  isOnePage={isOpen}  setisOnePage={setIsOpen} />

      <HomeIntro />

      <IntroSection />
       <TextScrollReveal />
      <RouteScrollMap />


      {/* <TextIntro/> */}

      {/* <ScrollDrawingLine /> */}
      
       {/* <div className="w-full  "> */}
        <SS></SS>
        {/* </div> */}
      {/* <div className="w-full h-screen"></div>
      <div className="w-full h-screen"></div> */}
      {/* <div ref={container} className="magnetic-wrapper">
        <button
          ref={button}
          className="magnetic-button"
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
        >
          Let's Connect
        </button>
      </div> */}


    </main>
  );
}
