function Contact() {
    return ( 
        <div className="mx-auto my-[120px] sm:w-[770px] md:w-[1024px] lg:w-[1280px] xl:w-[1730px]"> 
            <div className=" flex justify-center ">
                <div className="sm:w-[550px]" >
                    <div className="my-[20px] flex justify-center">
                        <button className="mb-[30px] border-4 text-[29px] font-semibold text-center py-[5px] w-[300px] tracking-[.30em] rounded-2xl ">CONTACT</button>
                    </div>
                    <div className="flex justify-center mb-[50px]">
                            <p className="w-[800px] leading-[26px] text-center">Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna quis libero viverra facilisis ut ac est.</p>
                    </div>
                    <div className="flex justify-center">
                        <img src="public/image/separatorBlack 2.svg" alt="" />
                    </div>
                </div>
            </div>
            <div className="flex justify-center ">
                <div className="w-[600px] sm:w-[400px] h-[600px] mb-[50px]">
                    <form className=" grid grid-cols-1 gap-[70px] mb-[50px]">
                        <input className="border-b-4 sm:border-b-2 md:border-b-2 lg:border-b-4 outline-none border-l-4 sm:border-l-2 md:border-l-2 lg:border-l-4 py-[10px] px-[10px]" type="text" placeholder="ENTER YOUR NAME*"/>
                        <input className="border-b-4 sm:border-b-2 md:border-b-2 lg:border-b-4 outline-none border-l-4 sm:border-l-2 md:border-l-2 lg:border-l-4 py-[10px] px-[10px]" type="text" placeholder="ENTER YOUR EMAIL*"/>
                        <input className="border-b-4 sm:border-b-2 md:border-b-2 lg:border-b-4 outline-none border-l-4 sm:border-l-2 md:border-l-2 lg:border-l-4 py-[10px] px-[10px]" type="emaile" placeholder="PHONE NUMBER"/>
                        <input className="border-b-4 sm:border-b-2 md:border-b-2 lg:border-b-4 outline-none border-l-4 sm:border-l-2 md:border-l-2 lg:border-l-4 pt-[10px] pb-[70px] px-[10px] " type="text" placeholder="YOUR MESSAGE*"/>
                        <button className="border-x-3 sm:border-x-2 md:border-x-2 lg:border-x-4 outline-none w-[250px] cursor-pointer font-semibold mx-auto py-[10px] px-[50px] text-[24px]">SUBMIT</button>
                    </form>
                </div> 
            </div>
        </div>
     );
}

export default Contact;