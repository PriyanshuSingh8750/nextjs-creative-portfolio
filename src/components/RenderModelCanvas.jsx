// src/components/RenderModelCanvas.jsx
'use client'

import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Suspense } from 'react'

export default function RenderModelCanvas({ children }) {
  return (
    <Canvas camera={{ position: [0, 0, 0.89], fov: 75 }}>
      <ambientLight intensity={0.2} />
      <Suspense fallback={null}>
        {children} {/* Renders the children (the wizard) passed from page.js */}
        <Environment preset="dawn" />
      </Suspense>
    </Canvas>
  );
}