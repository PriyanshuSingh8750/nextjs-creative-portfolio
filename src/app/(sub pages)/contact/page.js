import Image from "next/image";
import bg from "../../../../public/background/contact-background.png"
import Form from "@/components/contact/Form";


export default function Contact() {
  return (
    <>
     <Image 
        src={bg} 
        alt="background-image" 
        priority sizes="100vw"
        className="-z-50 fixed top-0 left-0 w-full h-full object-cover object-center opacity-50"
     />
     
    <article className="relative w-full flex flex-col items-center justify-center py-8 sm:py-0 space-y-8">
      <div className="flex flex-col items-center justify-center space-y-6 w-full sm:w-3/4">
        <h1 className="text-accent font-semibold text-center text-4xl capitalize">
          summon the wizard
        </h1>
        <p className="text-center font-light text-sm xs:text-base">
        Enter the realm of enchantment and let your words ripple through the cosmic weave. Whether you wish to spark collaborations, unveil hidden wonders, or share tales from your journey, your messages are precious scrolls in this magical domain. Use the form below to send your missives through the ethereal network and await the whisper of magic in return.
        </p>
      </div>
      <Form/>
    </article>

 
    </>
  );
}
