import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import PortfolioPage from "./pages/PortfolioPage";
import BlogsPage from "./pages/BlogsPage";
import ContactPage from "./pages/ContactPage";
import "./App.css";


export default function App() {
return (
<BrowserRouter>
<Header />


<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<AboutPage />} />
<Route path="/services" element={<ServicesPage />} />
<Route path="/portfolio" element={<PortfolioPage />} />
<Route path="/blogs" element={<BlogsPage />} />
<Route path="/contact" element={<ContactPage />} />
</Routes>


<Footer />
</BrowserRouter>
);
}