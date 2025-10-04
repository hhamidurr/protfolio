function Skills() {
    return ( 
        <>
            <div className="sm:w-[770px] md:w-[1026px] lg:w-[1280px] xl:w-[1730px] mx-auto py-[70px] bg-[#d7d7d74d]">
                <div className="flex justify-center">
                    <h2 className="mb-[30px] border-4 text-[29px] font-semibold text-center py-[5px] w-[300px] tracking-[.30em] rounded-2xl" data-aos="fade-up"
                data-aos-anchor-placement="top-bottom">SKILLS</h2>
                </div>
                <div className="my-[100px]" data-aos="fade-up"
                data-aos-anchor-placement="top-bottom">
                    <div className="flex justify-center" data-aos="fade-up"
                data-aos-anchor-placement="top-bottom">
                        <h3 className="w-[865px] mb-[60px] flex sm:justify-center md:justify-center lg:justify-start pl-[15px]  text-[25px] font-semibold tracking-[.30em]">USING NOW:</h3>
                    </div>
                    <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-10  xl:w-[900px] lg:w-[900px] md:w-[700px] sm:w-[550px] mx-auto mb-[90px]">
                        <div className="text-center">
                            <img className="w-[120px] h-[100px] mx-auto mb-[20px]" src="public/image/html.svg" alt="skill" />
                            <span className="tracking-[.30em]">HTML</span>
                        </div>
                        <div className="text-center">
                            <img className="w-[120px] h-[100px] mx-auto mb-[20px]" src="public/image/css.svg" alt="skill" />
                            <span className="tracking-[.30em]">CSS</span>
                        </div>
                        <div className="text-center">
                            <img className="w-[120px] h-[100px] mx-auto mb-[20px]" src="public/image/js.svg" alt="skill" />
                            <span className="tracking-[.30em]">JS</span>
                        </div>
                        <div className="text-center">
                            <img className="w-[120px] h-[100px] mx-auto mb-[20px]" src="public/image/react.svg" alt="skill" />
                            <span className="tracking-[.30em]">REACT</span>
                        </div>
                        
                        <div className="text-center">
                                <img className="w-[120px] h-[100px] mx-auto mb-[20px]" src="public/image/sass.svg" alt="skill" />
                            <span className="tracking-[.30em]">SASS</span>
                        </div>
                        <div className="text-center">
                            <img className="w-[120px] h-[100px] mx-auto mb-[20px]" src="public/image/figma.svg" alt="skill" />
                            <span className="tracking-[.30em]">FIGMA</span>
                        </div>
                        <div className="text-center">
                                <img className="w-[120px] h-[100px] mx-auto mb-[20px]" src="public/image/bootstap.svg" alt="skill" />
                            <span className="tracking-[.30em]">BOOTSTAP</span>
                        </div>
                        <div className="text-center">
                            <img className="w-[120px] h-[100px] mx-auto mb-[20px]" src="public/image/git.svg" alt="skill" />
                            <span className="tracking-[.30em]">GIT </span>
                        </div>
                    </div>
                </div>
                <div data-aos="fade-up"
                data-aos-anchor-placement="top-bottom">
                    <div className="flex justify-center"
                        data-aos="fade-up"
                        data-aos-anchor-placement="top-bottom">
                        <h3 className="w-[860px] mb-[60px]  flex sm:justify-center md:justify-center lg:justify-start pl-[10px] text-[25px] font-semibold tracking-[.30em]">LEARNING:</h3>
                    </div>
                    <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-10 xl:w-[900px] lg:w-[900px] md:w-[700px] sm:w-[550px] mx-auto">
                        <div className="text-center">
                                <img className="w-[110px] h-[110px] mx-auto mb-[20px]" src="public/image/node-js.png" alt="" />
                            <span className="tracking-[.30em]">NODE-JS</span>
                        </div>
                        <div className="text-center">
                            <img className="w-[80px] h-[110px] mx-auto mb-[20px]" src="public/image/mongodb.png" alt="" />
                            <span className="tracking-[.30em]">MONGOBD</span>
                        </div>
                        <div className="text-center">
                                <img className="w-[110px] h-[110px] mx-auto mb-[20px]" src="public/image/mysql.svg" alt="" />
                            <span className="tracking-[.30em]">MYSQL</span>
                        </div>
                        <div className="text-center">
                                <img className="w-[110px] h-[110px] mx-auto mb-[20px]" src="public/image/tsx.png" alt="" />
                            <span className="tracking-[.30em]">TSX</span>
                        </div>
                        
                    </div>
                </div>
            </div>
        <div/>
        </>
     );
}

export default Skills;