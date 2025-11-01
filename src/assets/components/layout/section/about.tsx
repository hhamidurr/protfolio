function About() {
  return (
    <>
      <div className="w-full bg-[#E5E5E5] pb-12">
        {/* Title Section */}
        <div className="px-6 sm:px-10 md:px-16 py-10 text-center text-black">
          <div
            className="flex justify-center tracking-[.30em] mb-12 mt-20"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <h2 className="text-2xl sm:text-3xl md:text-[29px] font-bold border-2 sm:border-4 w-[180px] sm:w-[220px] md:w-[250px] py-3 px-4 rounded-2xl">
              About Me
            </h2>
          </div>

          <p
            className="text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem
            varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna
            quis libero viverra facilisis ut ac est.
          </p>
        </div>

        {/* Explore Section */}
        <div className="text-center py-10 px-6 sm:px-12 md:px-20">
          <div
            className="flex justify-center mb-10"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <h2 className="text-base sm:text-lg font-semibold border-x w-[150px] sm:w-[200px] py-1">
              EXPLORE
            </h2>
          </div>

          {/* Separator */}
          <div
            className="flex justify-center my-16"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <img
              src="/image/separatorBlack 2.svg"
              alt="separator"
              className="w-[150px] sm:w-[200px]"
            />
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
            {/* DESIGN */}
            <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
              <h3 className="text-lg sm:text-xl font-bold tracking-[.23em] mb-3">
                DESIGN
              </h3>
              <p className="text-sm sm:text-base leading-relaxed max-w-md mx-auto">
                I can design the site based on your needs and suggestions. I can
                also design the site from scratch and consult you during the
                job.
              </p>
            </div>

            {/* DEVELOPMENT */}
            <div
              className="lg:mt-0"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <h3 className="text-lg sm:text-xl font-bold tracking-[.23em] mb-3">
                DEVELOPMENT
              </h3>
              <p className="text-sm sm:text-base leading-relaxed max-w-md mx-auto">
                I can develop the site based on your needs and suggestions. I
                can also develop the site from scratch and consult you during
                the job.
              </p>
            </div>

            {/* MAINTENANCE */}
            <div
              className="lg:col-span-2 justify-self-center mt-12 lg:mt-0"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <h3 className="text-lg sm:text-xl font-bold tracking-[.23em] mb-4">
                MAINTENANCE
              </h3>
              <p className="text-sm sm:text-base leading-relaxed max-w-md mx-auto">
                I can maintain and update your website regularly to keep it fast,
                secure, and up to date.
              </p>
            </div>
          </div>

          {/* Bottom Separator */}
          <div className="flex justify-center my-16">
            <img
              src="/image/separatorBlack 2.svg"
              alt="separator"
              className="w-[150px] sm:w-[200px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
