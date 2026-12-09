import React from "react";
import { motion } from "framer-motion";
import Footer from "./Footer";

const About = () => {
  // Framer Motion Variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.4, // Stagger child animations
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const textVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      backgroundColor: "#0ef",
      color: "#1f242d",
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  return (
  
    <div>
      <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="w-full h-screen grid sm:flex justify-between items-center px-[10%] pt-20 text-white bg-[#1f242d]"
    >
      {/* Left Section - Image */}
      <motion.div
        variants={imageVariants}
        className="max-w-md rounded-3xl flex justify-center mx-auto sm:mr-5 items-center"
      >
        <img
          className="rounded-full border border-[#0ef] shadow-lg shadow-[#0ef]"
          src="/img/Avatar.jpeg"
          alt="My-Image"
        />
      </motion.div>

      {/* Right Section - Text */}
      <motion.div variants={textVariants} className="max-w-[45%] grid justify-between items-center mx-auto">
        <h2 className="text-[32px] font-bold mb-4">
          About<span className="text-[#0ef]"> Me</span>
        </h2>
        <p className="text-[16px] leading-7 mb-6">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Modi non,
          commodi qui laboriosam dolorum accusamus dolorem ducimus minima, ut
          facere illum atque quas sequi eius expedita ea voluptate optio
          placeat.
        </p>
        <motion.button
          className="py-3 px-7 bg-[#0ef] rounded-[40px] font-semibold text-sm text-[#1f242d] tracking-[1px] no-underline hover:shadow-md hover:shadow-[#0ef] transition ease-in duration-300"
          variants={buttonVariants}
          whileHover="hover"
        >
          Read More
        </motion.button>
      </motion.div>

      </motion.div>
      <Footer />
    </div>
  );
};

export default About;
