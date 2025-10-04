function Portfolio() {
    return ( 
        <>
            <div className=" sm:w-[770px] md:w-[1026px] lg:w-[1280px] xl:w-[1730px] mx-auto">
                <div className="w-full h-[300px] bg-[#d7d7d7a8] sm:bg-[url(e:\protfolios\first-protfolio\public\image\image 12 (1).png)]  flex justify-center items-center">
                        <h2 className="w-[300px] border-4 text-[29px] font-semibold text-center py-[5px] tracking-[.30em] rounded-2xl">PORTFOLIO</h2>
                </div>
                <div className="w-full h-[80px] bg-[#1A1A1A] flex justify-center items-center">
                    <div className="flex text-center">
                        <ul className="flex">
                            <li className="text-[#7C7C7C] border-b-2 px-[70px] sm:px-[30px] lg:px-[70px] py-[5px] hover:text-white hover:border-b-2  cursor-pointer font-semibold  tracking-[.25em]">ALL</li>
                            <li className="text-[#7C7C7C] border-b-2 px-[70px] sm:px-[30px] lg:px-[70px] py-[5px] hover:text-white hover:border-b-2  cursor-pointer font-semibold  tracking-[.25em]">CODED</li>
                            <li className="text-[#7C7C7C] border-b-2 px-[70px] sm:px-[30px] lg:px-[70px] py-[5px] hover:text-white hover:border-b-2  cursor-pointer font-semibold  tracking-[.25em]">DESIGNED</li>
                        </ul>
                    </div>
                </div>
                <div className="grid xl:grid-cols-3 lg:grid-cols-2 sm:grid-cols-1 gap-2 bg-[#d7d7d7a8] py-6">
                    <img
                        data-aos="fade-right"
                        data-aos-anchor="#example-anchor"
                        data-aos-offset="500"
                        data-aos-duration="500"
                      className="rounded-2xl w-full" src="public/image/protfolio-1.png" alt=""></img>  

                    <img className="rounded-2xl w-full" src="public/image/protfolio-2.png" alt=""/>

                    <img
                        data-aos="fade-left"
                        data-aos-anchor="#example-anchor"
                        data-aos-offset="500"
                        data-aos-duration="500"
                     className="rounded-2xl w-full" src="public/image/protfolio-3.png" alt="" />

                    <img
                        data-aos="fade-right"
                        data-aos-anchor="#example-anchor"
                        data-aos-offset="500"
                        data-aos-duration="500"
                     className="rounded-2xl w-full" src="public/image/protfolio-4.png" alt="" />

                    <img className="rounded-2xl w-full" src="public/image/protfolio-5.png" alt=""/>
                    <img
                    data-aos="fade-left"
                    data-aos-anchor="#example-anchor"
                    data-aos-offset="500"
                    data-aos-duration="500"
                     className="rounded-2xl w-full" src="public/image/frotfolio-6.png" alt="" />
                </div>
            </div>
        </>
     );
}

export default Portfolio;