
import { Outlet } from "react-router-dom";
import Footer from "./assets/components/layout/section/footer";
import Navber from "./assets/components/layout/section/navber";

function App() {
    return ( 
        <div className=" mx-auto">
            <Navber/>
            <Outlet/>
            <Footer />
        </div>
     );
}

export default App;