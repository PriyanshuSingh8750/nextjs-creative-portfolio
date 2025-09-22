'use client';
import Image from "next/image";
import bg from "../../../../public/background/about-background.png";
import RenderModelCanvas from "@/components/RenderModelCanvas";
import AboutDetails from "@/components/about";
import dynamic from "next/dynamic";

const HatModel = dynamic(() => import("@/components/models/HatModel"), { ssr: false });

export default function AboutPage() {
  return (
    <>
      {/* Background Image */}
      <Image
        src={bg}
        priority
        sizes="100vw"
        alt="background-image"
        className="fixed top-0 left-0 w-full h-full object-cover object-center opacity-50 -z-50"
      />

      {/* Hat Model Section */}
      <div className="w-full h-screen absolute top-0 left-0 z-10 flex items-center justify-center pointer-events-none">
        <RenderModelCanvas>
          <HatModel />
        </RenderModelCanvas>
      </div>


   {/* Name + Title */}
  <div className="relative w-full h-screen flex flex-col items-center justify-center z-20 translate-y-14">
    <div className="text-center px-4">
      <h1 className="font-bold text-5xl xs:text-6xl sm:text-7xl lg:text-8xl text-accent leading-tight">
        Priyanshu Singh
      </h1>
      <p className="mt-3 text-base sm:text-lg text-foreground font-light max-w-[600px] mx-auto">
        Weaving magic with code. Scroll down to witness the spell.
      </p>
    </div>
  </div>


      {/* About Section */}
      <div className="relative z-30">
        <AboutDetails />
      </div>
    </>
  );
}
