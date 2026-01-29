import Navbar from "@components/Navbar.jsx";
import Welcome from "@components/Welcome.jsx";
import Dock from "@components/Dock.jsx";
import Home from "@components/Home.jsx";
import WindowControls from "@components/WindowControls.jsx";

import gsap from 'gsap'
import { Draggable } from "gsap/Draggable";
gsap.registerPlugin(Draggable);

export {
    Navbar,
    Welcome,
    Dock,
    Home,
    WindowControls
}