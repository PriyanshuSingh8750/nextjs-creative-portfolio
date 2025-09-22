// src/components/WizardClientWrapper.jsx
"use client"
import dynamic from 'next/dynamic'

// Dynamic import with SSR disabled for Three.js components
const Wizard = dynamic(() => import('@/components/models/Wizard'), {
  ssr: false,
})

export default function WizardClientWrapper() {
  return <Wizard />
}