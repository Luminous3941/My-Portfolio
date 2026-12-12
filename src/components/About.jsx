import { Link } from "react-router-dom";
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
      className="w-full min-h-screen flex flex-col lg:flex-row justify-center lg:justify-between items-center gap-8 px-[6%] lg:px-[10%] pt-28 pb-10 lg:pt-20 text-white bg-[#1f242d]"
    >
      {/* Left Section - Image */}
      <motion.div
        variants={imageVariants}
        className="w-full max-w-[18rem] sm:max-w-sm lg:max-w-md lg:basis-[42%] lg:shrink-0 rounded-3xl flex justify-center items-center"
      >
        <img
          className="rounded-full border border-[#0ef] shadow-lg shadow-[#0ef]"
          src="/img/Avatar.jpeg"
          alt="Illustrated portrait of Abubakr Lawal" width="646" height="632"
        />
      </motion.div>

      {/* Right Section - Text */}
      <motion.div variants={textVariants} className="w-full max-w-xl lg:max-w-[50%]">
        <h1 className="text-[32px] font-bold mb-4">
          About<span className="text-[#0ef]"> Me</span>
        </h1>
        <p className="text-[16px] leading-7 mb-6">
          I’m Abubakr Lawal, a frontend developer working with React and Tailwind CSS. I’ve built a portfolio with separate pages and a CrimBatt prototype that includes signup, camera capture, and a dashboard for energy rental plans.
        </p>
        <p className="text-[16px] leading-7 mb-6">
          I’m studying cloud computing and practicing Linux in Ubuntu on WSL2. So far, my practice has included Bash scripts and networking fundamentals such as subnetting, routing, and DNS.
        </p>
        <motion.div className="inline-flex" variants={buttonVariants} whileHover="hover">
        <Link to="/skills"
          className="py-3 px-7 bg-[#0ef] rounded-[40px] font-semibold text-sm text-[#1f242d] tracking-[1px] no-underline hover:shadow-md hover:shadow-[#0ef] transition ease-in duration-300"
        >
          View skills
        </Link>
        </motion.div>
      </motion.div>

      </motion.div>
      <Footer />
    </div>
  );
};

export default About;
