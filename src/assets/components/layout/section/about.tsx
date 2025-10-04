function About() {
    return (
        <>
         <div className="sm:w-[770px] md:w-[1026px] lg:w-[1280px] xl:w-[1730px]  bg-[#E5E5E5] pb-[50px] mx-auto">
            <div className="px-16 py-10 text-center text-black">

                <div className="flex justify-center tracking-[.30em] mb-[70px] mt-[100px]" data-aos="fade-up"
                        data-aos-anchor-placement="top-bottom">
                    <h2 className=" text-[29px] font-bold sm:font-semibold  border-4 sm:border-2 w-[300px] sm:w-[250px] py-3 px-2 rounded-2xl">About Me</h2>
                </div>
                
                <p className="" data-aos="fade-up"
     data-aos-anchor-placement="top-bottom">Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus. Sed ornare sit amet lorem </p>
                <p className=" mt-2" data-aos="fade-up"
     data-aos-anchor-placement="top-bottom">sed viverra. In vel urna quis libero viverra facilisis ut ac est.</p>
            </div>
            <div className="text-center py-10 sm:w-[770px] md:w-[1026px] lg:w-[1280px] xl:w-[1520px] mx-auto">
                <div className="flex justify-center" data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom">
                    <h2 className=" text-[20px] font-semibold border-x w-[200px]">EXPLORE</h2>
                </div>
                <div className="flex justify-center my-[100px]" data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom">
                    <img src="public/image/separatorBlack 2.svg" alt="img" />
                </div>
                <div className="grid sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-2">
                    <div className="" 
                        data-aos="fade-up"
                        data-aos-anchor-placement="top-bottom">
                        <h3 className="text-[18px] font-bold tracking-[.23em] mb-[15px]">DESIGN</h3>
                        <p className="w-[500px] mx-auto leading-[26px]">I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job.</p>
                    </div>
                    <div className="mt-[70px] lg:mt-0 xl:mt-0"
                        data-aos="fade-up"
                        data-aos-anchor-placement="top-bottom">
                        <h3 className="text-[18px] font-bold tracking-[.23em] mb-[15px]">DEVELOPMENT</h3>
                        <p className="w-[500px] mx-auto leading-[26px]">I can develop the site based on your needs and suggestions. I can also develop the site from scratch and consult you during the job.</p>
                    </div>
                    <div className="mt-[70px] lg:col-span-2 justify-self-center" 
                        data-aos="fade-up"
                        data-aos-anchor-placement="top-bottom">
                        <h3 className="mb-[30px] text-[18px] font-bold tracking-[.23em]">MAINTENANCE</h3>
                        <p className="w-[500px] leading-[26px] mx-auto">I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job.</p>
                    </div>
                </div>
                <div className="flex justify-center my-[70px]">
                    <img src="public/image/separatorBlack 2.svg" alt="img" />
                </div>
            </div>
        </div>
        </>
     );
}

export default About;