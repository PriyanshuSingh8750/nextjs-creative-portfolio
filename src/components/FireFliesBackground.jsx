"use client";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const createFirefly = () => ({
  id: Math.random(),
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  animationDuration: `${Math.random() * 5 + 5}s`,
});

const FireFliesBackground = () => {
  const [fireflies, setFireflies] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // For portal to work in client

    const addFireflyPeriodically = () => {
      const newFirefly = createFirefly();
      setFireflies((currentFireflies) => [
        ...currentFireflies.slice(-14),
        newFirefly,
      ]);
    };

    const interval = setInterval(addFireflyPeriodically, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed top-0 left-0 w-full h-full z-[5] overflow-hidden pointer-events-none">
      {fireflies.map((firefly) => (
        <div
          key={firefly.id}
          className="absolute rounded-full w-[14px] h-[14px] bg-firefly-radial filter brightness-125"
          style={{
            top: firefly.top,
            left: firefly.left,
            animation: `move ${firefly.animationDuration} infinite alternate`,
          }}
        />
      ))}
    </div>,
    document.body
  );
};

export default FireFliesBackground;
