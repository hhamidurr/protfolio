function Skills() {
  return (
    <>
      <div className="w-full py-16 bg-[#d7d7d74d] px-4 sm:px-6 md:px-12 lg:px-16">
        {/* Title */}
        <div className="flex justify-center mb-12">
          <h2
            className="border-4 text-2xl sm:text-3xl md:text-[29px] font-semibold text-center py-2 w-[200px] sm:w-[300px] tracking-[.30em] rounded-2xl"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            SKILLS
          </h2>
        </div>

        {/* USING NOW Section */}
        <div className="mb-16" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <h3 className="text-xl sm:text-2xl md:text-[25px] font-semibold tracking-[.30em] mb-8 text-center lg:text-left max-w-4xl mx-auto">
            USING NOW:
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { img: "/image/html.svg", name: "HTML" },
              { img: "/image/css.svg", name: "CSS" },
              { img: "/image/js.svg", name: "JS" },
              { img: "/image/react.svg", name: "REACT" },
              { img: "/image/sass.svg", name: "SASS" },
              { img: "/image/figma.svg", name: "FIGMA" },
              { img: "/image/bootstap.svg", name: "BOOTSTRAP" },
              { img: "/image/git.svg", name: "GIT" },
            ].map((skill, idx) => (
              <div key={idx} className="text-center">
                <img
                  className="w-[100px] sm:w-[120px] h-[100px] sm:h-[100px] mx-auto mb-4"
                  src={skill.img}
                  alt={skill.name}
                />
                <span className="tracking-[.30em]">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* LEARNING Section */}
        <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <h3 className="text-xl sm:text-2xl md:text-[25px] font-semibold tracking-[.30em] mb-8 text-center lg:text-left max-w-4xl mx-auto">
            LEARNING:
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { img: "/image/node-js.png", name: "NODE-JS" },
              { img: "/image/mongodb.png", name: "MONGODB" },
              { img: "/image/mysql.svg", name: "MYSQL" },
              { img: "/image/tsx.png", name: "TSX" },
            ].map((skill, idx) => (
              <div key={idx} className="text-center">
                <img
                  className="w-[100px] sm:w-[110px] h-[100px] sm:h-[110px] mx-auto mb-4"
                  src={skill.img}
                  alt={skill.name}
                />
                <span className="tracking-[.30em]">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Skills;
