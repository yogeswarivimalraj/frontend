import { useState } from "react";
import "./index.css";

function ReactNavbarApp(){

const [activeLink,setActiveLink] = useState("Home");

return(

<nav className="react-nav-container">

<ul className="react-nav-menu">

<li
className={`react-nav-item ${activeLink==="Home" ? "react-nav-active" : ""}`}
onClick={()=>setActiveLink("Home")}
>
Home
</li>

<li
className={`react-nav-item ${activeLink==="About" ? "react-nav-active" : ""}`}
onClick={()=>setActiveLink("About")}
>
About
</li>

<li
className={`react-nav-item ${activeLink==="Services" ? "react-nav-active" : ""}`}
onClick={()=>setActiveLink("Services")}
>
Services
</li>

<li
className={`react-nav-item ${activeLink==="Contact" ? "react-nav-active" : ""}`}
onClick={()=>setActiveLink("Contact")}
>
Contact
</li>

</ul>

</nav>

);

}

export default ReactNavbarApp;