// src/app/page.js
'use client'

import dynamic from 'next/dynamic'
import Image from "next/image";
import bg from "../../public/background/home-background.png";
import FireFliesBackground from "@/components/FireFliesBackground";
import Sound from "@/components/sound";
import ResponsiveComponent from '@/components/ResponsiveComponent';
import Navigation from '@/components/navigation';

// Dynamically import the RenderModelCanvas component with SSR disabled
const RenderModelCanvas = dynamic(() => import('@/components/RenderModelCanvas'), {
  ssr: false,
  loading: () => (
    <div className="text-white w-full h-screen flex items-center justify-center bg-black">
      Initializing 3D engine...
    </div>
  ),
});

const WizardClientWrapper = dynamic(() => import('@/components/WizardClientWrapper'), {
  ssr: false
});

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between relative overflow-hidden">
      <Image
        priority
        sizes="100vw"
        src={bg}
        alt="background-image"
        fill
        className="-z-50 w-full h-full object-cover object-center opacity-50"
      />

      <div className="w-full h-screen">
        <Navigation />
        <RenderModelCanvas>
          <ResponsiveComponent>
              {({ size }) => {
                return <WizardClientWrapper />;
              }}
          </ResponsiveComponent>
        </RenderModelCanvas>
      </div>

      <FireFliesBackground />
      <Sound />
      
    </main>
  );
}