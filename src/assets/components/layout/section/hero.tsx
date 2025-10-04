/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";

function TypingText({ text = "", speed = 80 }) {
  const [display, setDisplay] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;
    if (index <= text.length && mounted) {
      const timeout = setTimeout(() => {
        setDisplay(text.slice(0, index));
        setIndex((i) => i + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }

    // stop when done (you can add loop behavior here if you want)
    return () => {
      mounted = false;
    };
  }, [index, text, speed]);

  // initially start typing
  useEffect(() => {
    setDisplay("");
    setIndex(1);
  }, [text]);

  return (
    <p className="text-[20px] font-bold flex items-center gap-2">
      <span>{display}</span>
      <span
        aria-hidden="true"
        className="typing-cursor inline-block w-[10px] h-[24px] align-middle"
      />
      <style>{`
        .typing-cursor {
          border-right: 2px solid rgba(31, 41, 55, 1); /* dark cursor */
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          from,
          to {
            border-color: transparent;
          }
          50% {
            border-color: rgba(31, 41, 55, 1);
          }
        }
      `}</style>
    </p>
  );
}

function Hero() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="relative sm:w-[770px] md:w-[1026px] lg:w-[1280px] xl:w-[1730px] h-[822px] mx-auto bg-[#D7D7D7] flex justify-between items-center overflow-hidden">
      {/* Left text part */}
      <div className="w-[70%] text-center  mb-[140px]" data-aos="fade-right">
        <span className="text-[40px] font-bold" data-aos="zoom-in-up">Hi, I am</span>
        <h1 className="text-[64px] font-bold">Hamidur Rohman</h1>

        {/* Replace this with typing component */}
        <div className="flex justify-center ">

        <TypingText text="Front-end / Back-end Developer" speed={40} />
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 py-4 my-10" data-aos="zoom-in">
          <FaGithub className="text-[40px] hover:text-black transition-all duration-300 hover:scale-110" />
          <FaLinkedin className="text-[40px] transition-all duration-300 hover:scale-110" />
          <FaFacebookSquare className="text-[40px] transition-all duration-300 hover:scale-110" />
        </div>
      </div>

      {/* Image part */}
      <div className="relative bg-black w-[1300px] h-full rotate-[10deg] overflow-hidden" data-aos="fade-left">
        <img
          className="absolute rotate-[-10deg] w-[560px] h-[580px] mt-[100px] ml-[50px] object-cover rounded-xl"
          src="/image/WhatsApp Image 2025-06-26 at 5.51.08 PM.png"
          alt="hero-img"
        />
      </div>

      {/* Bottom Section */}
      <div className="absolute bottom-0 left-0 w-full h-[200px] bg-[#1d1d1d] px-16 py-[10px]" data-aos="fade-up">
        <h2 className="text-white text-[16px] font-bold py-2">IT BERRIES</h2>
        <p className="text-white/60 pb-4 max-w-[1000px]">
          Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem
          varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna
          quis libero viverra facilisis ut ac est. Morbi commodo, eros in
          dignissim tempus, lacus odio rutrum augue, in semper sem magna quis
          tellus. Etiam enim erat, suscipit eu semper a, dictum sit amet elit.
          Nunc egestas nisi eget enim gravida facilisis. Pellentesque laoreet
          varius turpis vel pharetra.
        </p>
        <button className="text-white text-[12px] font-semibold border px-[12px] py-1 rounded-md hover:bg-white hover:text-black transition-all duration-300">
          READ MORE
        </button>
      </div>
    </div>
  );
}

export default Hero;
