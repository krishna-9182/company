import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import About from "../components/About";
import Blogs from "../components/Blogs";


export default function Home() {
return (
<>
<Hero />
<Services />
<Portfolio /> 

<About />
<Blogs />
</>
);
}