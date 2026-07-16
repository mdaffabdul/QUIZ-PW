import React from "react";
import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { About } from "./components/about";
import { Catalog } from "./components/catalog";
import { Progress } from "./components/progress";
import { Footer } from "./components/footer";

export default function LandingPages() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Catalog />
      <Progress />
      <Footer />
    </div>
  );
}
