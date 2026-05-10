import "./App.css";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const appRef = useRef(null);

  const skyContainerRef = useRef(null);
  const heroCopyRef = useRef(null);
  const windowContainerRef = useRef(null);
  const heroHeaderRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // -----------------------------
      // Lenis
      // -----------------------------
      const lenis = new Lenis({
        smoothWheel: true,
        lerp: 0.08,
      });

      const raf = (time) => {
        lenis.raf(time * 1000);
      };

      lenis.on("scroll", ScrollTrigger.update);

      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // -----------------------------
      // Initial State
      // -----------------------------
      gsap.set(heroCopyRef.current, {
        yPercent: 100,
        opacity: 0,
      });

      // -----------------------------
      // Timeline
      // -----------------------------
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: `+=${window.innerHeight * 5}`,
          scrub: 1,
          pin: true,
        },
      });

      // STEP 1 → Window zoom
      tl.to(
        windowContainerRef.current,
        {
          scale: 15,
          ease: "power2.inOut",
          force3D: true,
        },
        0,
      );

      // STEP 2 → Reveal sky AFTER zoom
      tl.to(
        skyContainerRef.current,
        {
          opacity: 1,
          scale: 1,
          ease: "power2.out",
        },
        0.35,
      );

      // STEP 3 → Move sky slowly
      tl.to(
        skyContainerRef.current,
        {
          y: () => -(skyContainerRef.current.offsetHeight - window.innerHeight),
          ease: "none",
          force3D: true,
        },
        0.4,
      );

      // STEP 4 → Hide window after reveal
      tl.to(
        windowContainerRef.current,
        {
          opacity: 0,
          ease: "power2.out",
        },
        0.45,
      );

      // STEP 5 → Reveal text
      tl.to(
        heroCopyRef.current,
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        },
        0.65,
      );

      // STEP 6 → Header animation
      tl.to(
        heroHeaderRef.current,
        {
          scale: 1,
          opacity: 1,
          z: 0,
          ease: "power3.out",
        },
        0.7,
      );

      // -----------------------------
      // Cleanup
      // -----------------------------
      return () => {
        lenis.destroy();
        gsap.ticker.remove(raf);
      };
    }, appRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={appRef}>
      <section className="hero">
        <div className="sky-container" ref={skyContainerRef}>
          <img src="/sky.jpg" alt="sky" />
        </div>

        <div className="hero-copy" ref={heroCopyRef}>
          <h1>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas
            repellendus tempora quibusdam, sapiente labore quas quo eligendi ab,
            tenetur doloremque dolorum magnam reprehenderit assumenda. Atque
            aliquid quos porro. Culpa, ipsum!
          </h1>
        </div>

        <div className="window-container" ref={windowContainerRef}>
          <img src="window.jpg" alt="window" />
        </div>

        <div className="hero-header" ref={heroHeaderRef}>
          <div className="col">
            <h1>
              An aperture <br />
              into stillness
            </h1>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
              iusto quidem maxime dolorum obcaecati voluptates distinctio quas
              laudantium.
            </p>
          </div>

          <div className="col">
            <p>Ovservation Mode</p>

            <h1>
              Whrere destination
              <br />
              become a presence
            </h1>
          </div>
        </div>
      </section>

      <section className="outro">
        <h1>END OF VIEW</h1>
      </section>
    </div>
  );
};

export default App;
