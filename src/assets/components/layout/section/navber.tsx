import { NavLink } from "react-router-dom";

function Navber() {
    return ( 
        <nav className="flex justify-center gap-55 text-[16px] sm:w-[770px] md:w-[1026px] lg:w-[1280px] xl:w-[1730px] mx-auto font-semibold items-center bg-[#d7d7d7e1] backdrop-blur-sm text-[#11111175] py-[10px] border-b-2">
            <div className="mr-[500px]  ">
                <svg width="50" height="50" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stop-color="#111"/>
                        <stop offset="1" stop-color="#444"/>
                        </linearGradient>
                    </defs>
                    <rect width="100%" height="100%" fill="none"/>
                    <path d="M100 10 L165 47 L165 123 L100 160 L35 123 L35 47 Z"
                            fill="none" stroke="url(#g)" stroke-width="10" stroke-linejoin="round"/>
                    <path d="M70 55 v90
                            M130 55 v90
                            M70 100 h60"
                            fill="none" stroke="url(#g)" stroke-width="14" stroke-linecap="round"/>
                    <path d="M100 85 v30" stroke="#111" stroke-width="10" stroke-linecap="round"/>
                    </svg>
                </div>
                <div className="w-[700px] grid grid-cols-5 gap-2 items-center">
                    <NavLink to='home'>HOME</NavLink>
                    <NavLink to='about'>ABOUT</NavLink>
                    <NavLink to='skills'>SKILLS</NavLink>
                    <NavLink to='portfolio'>PORTFOLIO</NavLink>
                    <NavLink to='contact'className="bg-black p-[10px] text-white rounded-[10px] hover:rounded-full">CONTACT US</NavLink>

                </div>
        </nav>
     );
    };

export default Navber;