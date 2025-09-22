// ProjectLayout.jsx
"use client"
import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion';

const item = {
    hidden: {opacity:0, y:100},
    show: {opacity:1, y:0}
}

const NavLink = motion(Link)

const ProjectLayout = ({ name, description, date, demoLink }) => {
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    });

    return (
        <NavLink
            variants={item}
            href={demoLink}
            target="_blank"
            className="text-sm md:text-base flex flex-col sm:flex-row items-start sm:items-center justify-between w-full max-w-full relative rounded-lg overflow-hidden p-4 md:p-6 custom-bg hover:shadow-lg transition-shadow duration-200 gap-2 sm:gap-4"
        >
            <div className="flex flex-col sm:flex-row items-start sm:items-center flex-1 min-w-0 w-full sm:w-auto">
                <h2 className="text-foreground font-medium break-words mr-2 max-w-full">
                    {name}
                </h2>
                <p className="text-muted text-sm mt-1 sm:mt-0 sm:ml-4">
                    {description}
                </p>
            </div>

            <div className="flex-1 hidden sm:block mx-2 mb-1 border-b border-dashed border-muted" />

            <p className="text-muted sm:text-foreground whitespace-nowrap text-sm sm:text-base">
                {formattedDate}
            </p>
        </NavLink>
    )
}

export default ProjectLayout