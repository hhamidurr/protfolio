import { CgChevronDoubleUp } from "react-icons/cg";
import { LiaFacebookSquare } from "react-icons/lia";
import { CiLinkedin } from "react-icons/ci";
import { IoLogoInstagram } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";


function Footer() {
    return ( 
        <>
            <div className="bg-black w-full sm:w-[770px] md:w-[1024px] lg:w-[1280px] xl:w-[1730px]  h-[270px] text-white flex justify-center items-center mb-[30px] mx-auto">
                <div className="w-[700px]" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
                    <div className="text-center w-[170px] cursor-pointer mx-auto mb-[30px]">
                        <CgChevronDoubleUp className="mx-auto"/>
                        <h4 className="text-center">BACK TO TOP</h4>
                    </div>
                    <div className="flex justify-center mb-[30px] gap-3 text-4xl">
                        <LiaFacebookSquare />
                        <CiLinkedin />
                        <IoLogoInstagram />
                        <MdOutlineMail />
                    </div>
                    <p className="text-center">@2025 HAMIDUR ROHMAN - All Rights Reserved.</p>
                </div>
            </div>

        </>
     );
}

export default Footer;