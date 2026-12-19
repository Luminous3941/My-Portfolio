import { useState } from "react";
import emailjs from "emailjs-com";
import Footer from "./Footer";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (status === "sending") return;
    setStatus("sending");

    emailjs
      .send(
        "service_0z72f9j", // Replace with your service ID
        "template_m828t8j", // Replace with your template ID
        {
          from_name: formData.fullName,
          user_email: formData.email,
          user_number: formData.phoneNumber,
          user_subject: formData.subject,
          message: formData.message,
        },
        "bChhXrA-98eBmns_H" // Replace with your public key
      )
      .then(
        () => {
          setStatus("sent");
          setFormData({
            fullName: "",
            email: "",
            phoneNumber: "",
            subject: "",
            message: "",
          });
        },
        () => {
          setStatus("failed");
        }
      );
  };

  // Framer Motion variants for animations
  const containerVariants = {
    hidden: { opacity: 0, x: "-100vw" },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 50 } },
  };

  const inputVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.6 } },
  };

  const buttonVariants = {
    hover: {
      scale: 1.1,
      transition: { yoyo: Infinity, duration: 0.3 },
    },
  };

  return (
    <motion.div
      className="flex w-full min-h-screen flex-col space-y-5 items-center px-[10%] pt-20 text-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h1 className="text-[32px] font-bold">
        Contact <span className="text-[#0ef]">Me</span>
      </h1>
      <form
        onSubmit={handleSubmit}
        className="w-full grid gap-4 md:grid-cols-2 md:gap-[4%] mb-7"
      >
        <div className="grid gap-4 min-w-0">
          {["fullName", "email", "phoneNumber", "subject"].map((field) => (
            <motion.input
              key={field}
              className="h-10 bg-inherit border border-[#0ef] rounded-lg p-3"
              type={{ email: "email", phoneNumber: "tel" }[field] ?? "text"}
              name={field}
              placeholder={
                field === "fullName"
                  ? "Full Name"
                  : field === "phoneNumber"
                  ? "Phone Number"
                  : field.charAt(0).toUpperCase() + field.slice(1)
              }
              aria-label={{ fullName: "Full name", email: "Email", phoneNumber: "Phone number", subject: "Subject" }[field]}
              onChange={handleChange}
              value={formData[field]}
              variants={inputVariants}
              initial="hidden"
              animate="visible"
              required={field !== "phoneNumber"}
            />
          ))}
        </div>
        <div className="grid min-w-0">
          <motion.textarea
            className="h-[136px] bg-inherit border border-[#0ef] rounded-lg p-3"
            name="message"
            aria-label="Your message"
            placeholder="Your Message"
            onChange={handleChange}
            value={formData.message}
            variants={inputVariants}
            initial="hidden"
            animate="visible"
            required
          />
          <motion.button
            type="submit"
            disabled={status === "sending"}
            className="py-3 px-7 mt-2 max-w-full disabled:opacity-60 text-center min-h-10 mx-auto transform bg-[#0ef] rounded-[40px] font-semibold transition ease-in duration-300 text-sm text-[#1f242d] tracking-[1px] no-underline hover:bg-[#1f242d] hover:text-[#0ef] hover:shadow-none hover:border-[#0ef] hover:border"
            variants={buttonVariants}
            whileHover="hover"
          >
            {status === "sending" ? "Sending…" : "Send Message"}
          </motion.button>
          <div role="status" className="text-center text-sm mt-2">
            {status === "sent" && "Message sent!"}
            {status === "failed" && "Message could not be sent. Please try again."}
          </div>
        </div>
      </form>
      <Footer />
    </motion.div>
  );
};

export default Contact;
