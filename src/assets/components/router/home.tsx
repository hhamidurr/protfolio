import About from "../layout/section/about";
import Contact from "../layout/section/contact";
import Hero from "../layout/section/hero";
import Portfolio from "../layout/section/portflio";
import Skills from "../layout/section/skills";

function Home() {
    return ( 
        <>
        <Hero/>
        <About/>
        <Skills/>
        <Portfolio/>
        <Contact/>
        
        </>
     );
}

export default Home;