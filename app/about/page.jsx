import Navbar from "@/components/Navbar/Navbar";
import dynamic from "next/dynamic";
import React from "react";

// Lazy-load Particles/Scene (heavy Three.js Canvas component) — loads after initial page shell renders
const Scene = dynamic(() => import("@/components/About/Particles/Particles"), {
  ssr: false,
  loading: () => <div className="w-screen h-screen bg-black" />,
});

const About = () => {
  return (
    <div className="w-screen h-screen bg-black text-white overflow-hidden relative">
     <Navbar />
      <Scene/>
      <ScrollText />
      <div className="absolute lg:text-[17rem] text-7xl font-extrabold tracking-widest bottom-0 right-1/2 translate-x-1/2 w-auto leading-none">SMATIK</div>
    </div>
  );
};

export default About;

const ScrollText = (props) => {
  return (
    <div className="w-full flex items-center justify-between font-bold lg:text-3xl text-xl text-white absolute lg:top-1/2 top-2/3 lg:px-20" {...props}>
      <div>+</div>
      <div>+</div>
      <div>Scroll to Explore</div>
      <div>+</div>
      <div>+</div>
    </div>
  );
};
