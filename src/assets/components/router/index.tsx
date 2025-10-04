import { createBrowserRouter } from "react-router-dom";
import App from "../../../App";
import About from "../layout/section/about";
import Skills from "../layout/section/skills";
import Contact from "../layout/section/contact";
import Portfolio from "../layout/section/portflio";
import Home from "./home";

const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                path: "/",
                Component: Home
            },
            {
                path: "home",
                Component: Home
            },
            {
                path: "about",
                Component: About
            },
            {
                path: "skills",
                Component: Skills
            },
            {
                path:"portfolio",
                Component: Portfolio
            },
            {
                path: "contact",
                Component: Contact
            }
        ]

    }
])

export default router;