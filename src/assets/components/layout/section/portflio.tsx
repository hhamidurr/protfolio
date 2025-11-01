function Portfolio() {
  return (
    <>
      <div className="w-full bg-[#d7d7d7a8]">
        {/* Portfolio Header */}
        <div className="w-full h-[250px] sm:h-[300px] bg-gray-300 sm:bg-[url('/image/image 12 (1).png')] bg-cover bg-center flex justify-center items-center">
          <h2 className="w-[200px] sm:w-[300px] border-4 text-[24px] sm:text-[29px] font-semibold text-center py-2 sm:py-3 tracking-[.30em] rounded-2xl">
            PORTFOLIO
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="w-full h-[80px] bg-[#1A1A1A] flex justify-center items-center">
          <ul className="flex flex-wrap gap-4 sm:gap-6 text-center">
            <li className="text-[#7C7C7C] border-b-2 px-4 sm:px-6 py-2 hover:text-white hover:border-b-2 cursor-pointer font-semibold tracking-[.25em]">
              ALL
            </li>
            <li className="text-[#7C7C7C] border-b-2 px-4 sm:px-6 py-2 hover:text-white hover:border-b-2 cursor-pointer font-semibold tracking-[.25em]">
              CODED
            </li>
            <li className="text-[#7C7C7C] border-b-2 px-4 sm:px-6 py-2 hover:text-white hover:border-b-2 cursor-pointer font-semibold tracking-[.25em]">
              DESIGNED
            </li>
          </ul>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 p-4 sm:p-6">
          <img
            data-aos="fade-right"
            data-aos-anchor="#example-anchor"
            data-aos-offset="500"
            data-aos-duration="500"
            className="rounded-2xl w-full object-cover"
            src="/image/protfolio-1.png"
            alt="Portfolio 1"
          />
          <img
            className="rounded-2xl w-full object-cover"
            src="/image/protfolio-2.png"
            alt="Portfolio 2"
          />
          <img
            data-aos="fade-left"
            data-aos-anchor="#example-anchor"
            data-aos-offset="500"
            data-aos-duration="500"
            className="rounded-2xl w-full object-cover"
            src="/image/protfolio-3.png"
            alt="Portfolio 3"
          />
          <img
            data-aos="fade-right"
            data-aos-anchor="#example-anchor"
            data-aos-offset="500"
            data-aos-duration="500"
            className="rounded-2xl w-full object-cover"
            src="/image/protfolio-4.png"
            alt="Portfolio 4"
          />
          <img
            className="rounded-2xl w-full object-cover"
            src="/image/protfolio-5.png"
            alt="Portfolio 5"
          />
          <img
            data-aos="fade-left"
            data-aos-anchor="#example-anchor"
            data-aos-offset="500"
            data-aos-duration="500"
            className="rounded-2xl w-full object-cover"
            src="/image/frotfolio-6.png"
            alt="Portfolio 6"
          />
        </div>
      </div>
    </>
  );
}

export default Portfolio;
