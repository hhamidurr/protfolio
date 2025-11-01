import { CgChevronDoubleUp } from "react-icons/cg";
import { LiaFacebookSquare } from "react-icons/lia";
import { CiLinkedin } from "react-icons/ci";
import { IoLogoInstagram } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";

function Footer() {
  return (
    <footer className="bg-black w-full text-white py-12">
      <div className="max-w-4xl mx-auto px-4 flex flex-col items-center gap-8">
        
        {/* Back to Top */}
        <div className="text-center cursor-pointer flex flex-col items-center gap-2" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <CgChevronDoubleUp className="text-3xl sm:text-4xl mx-auto" />
          <h4 className="text-base sm:text-lg font-semibold">BACK TO TOP</h4>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 text-3xl sm:text-4xl">
          <LiaFacebookSquare className="hover:text-gray-400 transition" />
          <CiLinkedin className="hover:text-gray-400 transition" />
          <IoLogoInstagram className="hover:text-gray-400 transition" />
          <MdOutlineMail className="hover:text-gray-400 transition" />
        </div>

        {/* Footer Text */}
        <p className="text-center text-sm sm:text-base">
          © 2025 HAMIDUR ROHMAN - All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
