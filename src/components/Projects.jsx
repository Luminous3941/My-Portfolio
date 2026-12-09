import React from "react";
import data from "../data.json";
import Footer from "./Footer";
import { motion } from "framer-motion";

const Projects = () => {
  // Framer Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 1, // Stagger the appearance of child elements
        delayChildren: 0.5,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    hover: { scale: 1.05, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen px-[10%] pt-20 pb-5 bg-[#1f242d] text-white"
    >
      <p className="text-[32px] font-bold mb-8 text-center">
        My <span className="text-[#0ef]">Projects</span>
      </p>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        variants={containerVariants}
      >
        {data.map((project, index) => (
          <motion.div
            key={index}
            className="border border-[#0ef] rounded-3xl p-6 flex flex-col items-center text-center bg-[#20252d] shadow-lg shadow-[#0ef] hover:shadow-none transition-transform duration-300"
            variants={cardVariants}
            whileHover="hover"
          >
            <img
              className="rounded-xl mb-4 w-full h-48 object-cover"
              src={project.image}
              alt={project.title}
            />
            <p className="mb-4 font-semibold text-lg">{project.title}</p>
            <p className="text-sm mb-5">{project.description}</p>
            <a
              className="py-3 px-7 bg-[#0ef] rounded-[40px] font-semibold text-sm text-[#1f242d] tracking-[1px] no-underline hover:bg-[#1f242d] hover:text-[#0ef] hover:shadow-none hover:border-[#0ef] hover:border transition ease-in duration-300"
              href={project.proLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Review Project
            </a>
          </motion.div>
        ))}
      </motion.div>
      <Footer />
    </motion.div>
  );
};

export default Projects;
