"use client"
import { motion } from "framer-motion"
import ProjectLayout from "./ProjectLayout"

const container = {
    hidden: {opacity:0},
    show: {
        opacity: 1,
        transition:{
            staggerChildren: 0.3,
            delayChildren: 1.5,
        }
    }
}

const ProjectList = ({projects}) => {
    return  (
        <motion.div 

        variants={container}
                        initial="hidden"
                        animate="show"
        className="ww-full px-4 mx-auto space-y-6 md:space-y-8
                      max-w-screen-sm
                      sm:max-w-screen-md
                      md:max-w-screen-lg
                      lg:max-w-screen-xl
                      xl:max-w-screen-2xl">
            {projects.map((project, index) =>{
                return <ProjectLayout key={index} {...project} />
            })}
        </motion.div>
    )
}

export default ProjectList