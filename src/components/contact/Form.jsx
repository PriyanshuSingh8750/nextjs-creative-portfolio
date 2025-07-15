"use client"
import React from 'react';
import { useForm } from 'react-hook-form';
import emailjs from "@emailjs/browser"
import { Toaster, toast } from 'sonner';
import { motion } from 'framer-motion';

const container = {
  hidden: {opacity:0},
  show: {
      opacity: 1,
      transition:{
          staggerChildren: 0.3,
          delayChildren: 0.2,
      }
  }
}

const item = {
  hidden: {scale:0},
  show: {scale:1}
}

export default function Form() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const sendEmail = (params) => {

  const toastId = toast.loading("Sending your message, please wait...")
    emailjs
      .send(
        process.env.NEXT_PUBLIC_SERVICE_ID, 
        process.env.NEXT_PUBLIC_TEMPLATE_ID, 
        params,
        {
          publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY,
          limitRate: {
            throttle: 5000,
          }
        }
      )
      .then(
        () => toast.success("I have received your message, I will get back to you soon!",{
          id: toastId
        }),
        (error) => toast.error("There was an error sending your message, please try again later!",{
          id: toastId
        })
      );
  };

  const onSubmit = (data) => {
    const templateParams = {
      to_name: "Priyanshu Singh",
      from_name: data.name,
      reply_to: data.email,
      message: data.message,
    }
    sendEmail(templateParams)
  };

  return (
    <>
    <Toaster richColors={true} />
    <motion.form 
    variants={container}
    initial="hidden"
    animate="show"
      onSubmit={handleSubmit(onSubmit)}
      className='max-w-md w-full flex flex-col items-center justify-center space-y-4'
    >
      {/* Name Field */}
      <div className='w-full'>
        <motion.input 
        variants={item} 
          type="text" 
          placeholder="Name"
          {...register("name", { 
            required: 'Name is required',
            minLength: {
              value: 3,
              message: "Name must be at least 3 characters"
            }
          })}
          className={`w-full p-2 rounded-md shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 custom-bg ${
            errors.name ? 'border border-accent' : ''
          }`}
        />
        {errors.name && (
          <span className="inline-block self-start text-accent text-sm mt-1">
            {errors.name.message}
          </span>
        )}
      </div>

      {/* Email Field */}
      <div className='w-full'>
        <motion.input
        variants={item} 
          type="email" 
          placeholder="Email"
          {...register("email", { 
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address"
            }
          })}
          className={`w-full p-2 rounded-md shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 custom-bg ${
            errors.email ? 'border border-accent' : ''
          }`}
        />
        {errors.email && (
          <span className="inline-block self-start text-accent text-sm mt-1">
            {errors.email.message}
          </span>
        )}
      </div>

      {/* Message Field */}
      <div className='w-full'>
        <motion.textarea 
        variants={item}
          placeholder='Message'
          {...register("message", { 
            required: 'Message is required',
            minLength: {
              value: 50,
              message: "Message must be at least 50 characters"
            },
            maxLength: {
              value: 500,
              message: "Message must be less than 500 characters"
            }
          })}
          className={`w-full p-2 rounded-md shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 custom-bg min-h-[120px] ${
            errors.message ? 'border border-accent' : ''
          }`}
        />
        {errors.message && (
          <span className="inline-block self-start text-accent text-sm mt-1">
            {errors.message.message}
          </span>
        )}
      </div>

      <motion.input
      variants={item} 
        type="submit"
        value="Cast your message!"
        className='px-10 py-4 rounded-md shadow-lg bg-background border border-accent/30 hover:shadow-glass-sm backdrop-blur-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer capitalize' 
      />
    </motion.form>
    </>
  );
}