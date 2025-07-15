import Image from "next/image";
import bg from "../../public/background/home-background.png";
import RenderModel from "@/components/RenderModel";
import Navigation from "@/components/navigation";
import WizardClientWrapper from '@/components/WizardClientWrapper';

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden">
      <Image 
        priority 
        sizes="100vw" 
        src={bg} 
        alt="background-image" 
        fill 
        className="w-full h-full object-cover object-center opacity-50 z-0"
      />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <Navigation />
        <RenderModel>
          <WizardClientWrapper />
        </RenderModel>
      </div>
    </main>
  );
}
