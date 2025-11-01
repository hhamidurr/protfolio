import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaLinkedin, FaFacebookSquare, FaGithub } from "react-icons/fa";

function TypingText({ text = "", speed = 80 }) {
  const [display, setDisplay] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let mounted = true;
    if (index <= text.length && mounted) {
      const timeout = setTimeout(() => {
        setDisplay(text.slice(0, index));
        setIndex((i) => i + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }
    return () => {
      mounted = false;
    };
  }, [index, text, speed]);

  useEffect(() => {
    setDisplay("");
    setIndex(1);
  }, [text]);

  return (
    <p className="text-lg sm:text-xl font-bold flex items-center gap-2">
      <span>{display}</span>
      <span
        aria-hidden="true"
        className="typing-cursor inline-block w-[10px] h-[24px] align-middle"
      />
      <style>{`
        .typing-cursor {
          border-right: 2px solid rgba(31, 41, 55, 1);
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          from, to { border-color: transparent; }
          50% { border-color: rgba(31, 41, 55, 1); }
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
    <div>
      {/* Main Hero Section */}
      <div className="w-full min-h-[800px] bg-[#D7D7D7] flex flex-col-reverse md:flex-row  justify-center items-center sm:px-10 lg:px-20  md:py-0">
        {/* Left Text Part */}
        <div className="text-center md:text-left md:w-1/2 flex flex-col items-center md:items-start gap-4">
          <span className="text-3xl sm:text-4xl font-bold">Hi, I am</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold">
            Hamidur Rohman
          </h1>

          <TypingText text="Front-end / Back-end Developer" speed={40} />

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start gap-6 py-4 mt-6">
            <FaGithub className="text-[32px] hover:text-black transition-all duration-300 hover:scale-110 cursor-pointer" />
            <FaLinkedin className="text-[32px] hover:text-blue-700 transition-all duration-300 hover:scale-110 cursor-pointer" />
            <FaFacebookSquare className="text-[32px] hover:text-blue-600 transition-all duration-300 hover:scale-110 cursor-pointer" />
          </div>
        </div>

        {/* Right Image Part */}
        <div className="relative w-[250px] sm:w-[350px] md:w-[450px] lg:w-[550px] aspect-square rounded-full border-4 border-white bg-black overflow-hidden sm:mt-[40px] mb-10 md:mb-0">
          <img
            className="absolute inset-0 w-full h-full object-cover"
            src="/image/WhatsApp Image 2025-06-26 at 5.51.08 PM.png"
            alt="hero-img"
          />
        </div>
      </div>

      {/* Bottom Info Section */}
      <div className="w-full bg-[#1d1d1d] px-6 sm:px-12 md:px-40 py-10">
        <h2 className="text-white text-[18px] font-bold mb-2">IT BERRIES</h2>
        <p className="text-white/60 text-sm sm:text-base max-w-3xl mb-4">
          Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem
          varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna
          quis libero viverra facilisis ut ac est. Morbi commodo, eros in
          dignissim tempus, lacus odio rutrum augue, in semper sem magna quis
          tellus. Etiam enim erat, suscipit eu semper a, dictum sit amet elit.
          Nunc egestas nisi eget enim gravida facilisis.
        </p>
        <button className="text-white text-[12px] sm:text-[14px] font-semibold border px-[12px] py-2 rounded-md hover:bg-white hover:text-black transition-all duration-300">
          READ MORE
        </button>
      </div>
    </div>
  );
}

export default Hero;
