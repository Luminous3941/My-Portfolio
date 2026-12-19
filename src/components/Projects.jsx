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
      <h1 className="text-[32px] font-bold mb-8 text-center">
        My <span className="text-[#0ef]">Projects</span>
      </h1>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        variants={containerVariants}
      >
        {data.map(project => (
          <motion.div
            key={project.id}
            className="border border-[#0ef] rounded-3xl p-6 flex flex-col items-center text-center bg-[#20252d] shadow-lg shadow-[#0ef] hover:shadow-none transition-transform duration-300"
            variants={cardVariants}
            whileHover="hover"
          >
            {project.image ? (
              <img
                className="rounded-xl mb-4 w-full h-48 object-cover"
                src={project.image}
                alt={project.imageAlt}
              />
            ) : (
              <div className="rounded-xl mb-4 w-full h-48 grid place-items-center bg-[#181d25] text-[#0ef] font-mono text-2xl" aria-hidden="true">
                {project.graphic}
              </div>
            )}
            <h2 className="mb-4 font-semibold text-lg">{project.title}</h2>
            <p className="text-sm mb-5">{project.description}</p>
            <div className="mt-auto flex flex-wrap justify-center gap-2">
              {project.demoLink && <a
                className="py-3 px-7 bg-[#0ef] rounded-[40px] font-semibold text-sm text-[#1f242d] tracking-[1px] hover:bg-white transition-colors duration-300"
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title}`}
              >
                Live demo
              </a>}
              {project.proLink && <a
                className="py-3 px-7 bg-[#0ef] rounded-[40px] font-semibold text-sm text-[#1f242d] tracking-[1px] no-underline hover:bg-[#1f242d] hover:text-[#0ef] hover:shadow-none hover:border-[#0ef] hover:border transition ease-in duration-300"
                aria-label={`View source for ${project.title}`}
                href={project.proLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                View source
              </a>}
            </div>
          </motion.div>
        ))}
      </motion.div>
      <Footer />
    </motion.div>
  );
};

export default Projects;
