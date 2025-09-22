"use client";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Modal component
const Modal = ({ toggle, onClose }) => {
  const [modalRoot, setModalRoot] = useState(null);

  useEffect(() => {
    setModalRoot(document.getElementById("my-modal"));
  }, []);

  if (!modalRoot) return null;

  return createPortal(
    <div className="fixed inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center pointer-events-auto">
      <div className="bg-background/20 border border-accent/30 border-solid backdrop-blur-[6px] py-8 px-6 xs:px-10 sm:px-16 rounded shadow-glass-inset text-center space-y-8">
        <p className="font-light">
          Do you like to play the background music?
        </p>
        <div>
          <button
            onClick={toggle}
            className="px-4 py-2 border border-accent/30 border-solid hover:shadow-glass-sm rounded mr-2"
          >
            Yes
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 border border-accent/30 border-solid hover:shadow-glass-sm rounded"
          >
            No
          </button>
        </div>
      </div>
    </div>,
    modalRoot
  );
};

const Sound = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // This function is called when the "Yes" button in the modal is clicked,
  // or when the user manually clicks the sound icon.
  const toggle = () => {
    const newState = !isPlaying;
    setIsPlaying(newState);
    if (newState) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
    // Update consent and hide the modal
    localStorage.setItem("musicConsent", String(newState));
    localStorage.setItem("consentTime", new Date().toISOString());
    setShowModal(false);
  };

  // This function is only for the "No" button in the modal.
  const onClose = () => {
    setIsPlaying(false);
    audioRef.current.pause();
    localStorage.setItem("musicConsent", "false");
    localStorage.setItem("consentTime", new Date().toISOString());
    setShowModal(false);
  };

  // Check for consent and show modal on mount
  useEffect(() => {
    const consent = localStorage.getItem("musicConsent");
    const consentTime = localStorage.getItem("consentTime");

    const validConsent =
      consent &&
      consentTime &&
      new Date(consentTime).getTime() + 3 * 24 * 60 * 60 * 1000 > new Date();

    if (validConsent) {
      const isConsentTrue = consent === "true";
      setIsPlaying(isConsentTrue);
      // If consent is true, we still need a user interaction to play the audio.
      if (isConsentTrue) {
        const playMusicOnInteraction = () => {
          audioRef.current.play();
          document.removeEventListener("click", playMusicOnInteraction);
          document.removeEventListener("touchstart", playMusicOnInteraction);
        };
        document.addEventListener("click", playMusicOnInteraction);
        document.addEventListener("touchstart", playMusicOnInteraction);
      }
    } else {
      // No valid consent, so show the modal
      setShowModal(true);
    }
  }, []);

  return (
    <div className="fixed top-4 right-2.5 xs:right-4 z-50 group">
      {showModal && (
        <Modal 
          onClose={onClose} 
          toggle={toggle} 
        />
      )}
      <audio ref={audioRef} loop>
        <source src={"/audio/birds39-forest-20772.mp3"} type="audio/mpeg" />
        your browser does not support the audio element.
      </audio>
      <motion.button
        onClick={toggle}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        className="w-10 h-10 xs:w-14 xs:h-14 text-foreground rounded-full flex items-center justify-center cursor-pointer z-50 p-2.5 xs:p-4 custom-bg"
        aria-label="Sound control button"
        name="Sound control button"
      >
        {isPlaying ? (
          <Volume2 className="w-full h-full text-foreground group-hover:text-accent" strokeWidth={1.5} />
        ) : (
          <VolumeX className="w-full h-full text-foreground group-hover:text-accent" strokeWidth={1.5} />
        )}
      </motion.button>
    </div>
  );
};

export default Sound;