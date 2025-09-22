"use client"
import React from 'react'
// import ItemLayout from "./ItemLayout";
import { motion } from 'framer-motion';
import clsx from 'clsx';


const ItemLayout = ({ children, className }) => {
    return (
        <motion.div className={clsx(
            'custom-bg p-6 sm:p-8 rounded-xl flex items-center justify-center space-y-8',
            className
        )}
        >
            {children}
        </motion.div>
    );
}
const AboutDetails = () => {
    return (
        <section className='py-20 w-full'>
            <div className='grid grid-cols-12 gap-4 xs:gap-6 md:gap-8 w-full'>

                <ItemLayout className={'col-span-full lg:col-span-8 row-span-2 flex-col items-start'}>
                    <h2 className='text-xl md:text-2xl text-left w-full capitalize'>
                        Architect of Enchantment
                    </h2>
                    <p className='font-light text-xs sm:text-sm md:text-base'>
                        My journey in web development is fueled by a passion for blending creativity with technology.
                        With JavaScript as my core spell, I craft intuitive and dynamic experiences using frameworks like React.js and Next.js.
                        I design seamless portals (websites) that connect users across the digital realms, ensuring they are not only fast and secure but also visually captivating.
                        The power of Jamstack architecture enables me to build lightning-fast and scalable solutions, while my eye for design ensures every creation is both functional and elegant.
                        Join me as I continue to explore new spells and technologies to shape the web’s future.


                    </p>
                </ItemLayout>
                <ItemLayout className={'col-span-full xs:col-span-6 lg:col-span-4 text-accent'}>
                    <p className='font-semibold w-full text-left text-2xl sm:text-5xl'>
                        5+ <sub className='font-semibold text-base'>projects</sub>
                    </p>
                </ItemLayout>

                <ItemLayout className={'col-span-full xs:col-span-6 lg:col-span-4 text-accent'}>
                    <p className='font-semibold w-full text-left text-2xl sm:text-5xl'>
                        2+ <sub className='font-semibold text-base'>years of experience</sub>
                    </p>
                </ItemLayout>
                    
                <ItemLayout className={"col-span-full sm:col-span-6 md:col-span-4 !p-0"}>
                <img className='w-full h-auto' src='https://github-readme-stats.vercel.app/api/top-langs/?username=PriyanshuSingh8750&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false' alt='PriyanshuSingh8750' loading='lazy'/>
                </ItemLayout>

                <ItemLayout className={"col-span-full md:col-span-8 !p-0"}>
                <img className='w-full h-auto' src='https://github-readme-stats.vercel.app/api?username=PriyanshuSingh8750&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false' alt='PriyanshuSingh8750' loading='lazy'/>
                </ItemLayout>

                <ItemLayout className={"col-span-full"}>
                <img className='w-full h-auto' src='https://skillicons.dev/icons?i=js,html,css,bootstrap,c,cpp,eclipse,flask,git,github,idea,java,jenkins,linux,matlab,mongodb,mysql,netlify,nextjs,nodejs,npm,postgres,postman,powershell,pycharm,py,react,spring,selenium,tailwind,threejs,ubuntu,vercel,vscode,' alt='PriyanshuSingh8750' loading='lazy'/>
                </ItemLayout>

                <ItemLayout className={"col-span-full md:col-span-full md:col-span-6 !p-0"}>
                <img className='w-full h-auto' src="https://github-readme-streak-stats.herokuapp.com?user=PriyanshuSingh8750&theme=dark&hide_border=true&ring=FEFE5B&background=EB545400&currStreakLabel=FEFE5B&token=YOUR_GITHUB_PAT" 
                alt='PriyanshuSingh8750' loading='lazy' />
                </ItemLayout>

                <ItemLayout className={"col-span-6 !p-0"}>
                    <img 
                        className='w-full h-auto' 
                        src='https://github-readme-stats.vercel.app/api/pin/?username=PriyanshuSingh8750&repo=Keeper-App&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false&description_lines_count=2' 
                        alt='Keeper App' 
                        loading='lazy'
                    />
                </ItemLayout>


                
            </div>
        </section>
    )
}

export default AboutDetails