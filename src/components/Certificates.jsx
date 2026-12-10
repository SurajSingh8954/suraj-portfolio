import React from "react";
import { motion } from "framer-motion";
import certificateImg from "../assets/Gemini3.png";
import { Award, Calendar, ExternalLink } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const Certificates = () => {
  const certificate = [
    {
  id: 1,
  title: "Web Development Internship",
  issuer: "H.I.T. Dehradun",
  date: "2026",
  credentialUrl: "#",
},
    // {
    //   id: 2,
    //   title: "JavaScript Development",
    //   issuer: "Meta",
    //   date: "2026",
    //   credentialUrl: "#",
    // },
    // {
    //   id: 3,
    //   title: "React Development",
    //   issuer: "Meta",
    //   date: "2026",
    //   credentialUrl: "#",
    // },
    // {
    //   id: 4,
    //   title: "Full Stack Development",
    //   issuer: "Meta",
    //   date: "2026",
    //   credentialUrl: "#",
    // },
  ];

  return (
    <section
      id="certificates"
      className="min-h-screen flex items-center relative overflow-hidden py-20"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-14">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Certificate Image */}
          <div
            className="lg:w-2/5 w-full flex justify-center"
            data-aos="fade-right"
          >
            <div className="relative group">

              {/* Outer Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-full filter blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

              {/* Certificate Image */}
              <img
                src={certificateImg}
                alt="Certificates"
                className="relative z-10 w-full h-full object-cover rounded-full transform group-hover:scale-105 transition-transform duration-500"
              />

              {/* Border 1 */}
              <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-110 group-hover:scale-125 transition-transform duration-500"></div>

              {/* Border 2 */}
              <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-125 group-hover:scale-150 transition-transform duration-500"></div>
            </div>
          </div>

          {/* Certificates Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:w-3/5 w-full"
          >
            {/* Heading */}
            <motion.div variants={containerVariants}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                My{" "}
                <span className="text-red-500 dark:text-red-400">
                  Certificates
                </span>
              </h2>
            </motion.div>

            {/* Certificate List */}
            <motion.div
              variants={containerVariants}
              className="mt-8 space-y-4"
            >
              {certificate.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  variants={itemVariants}
                  className={`p-3 sm:p-4 flex flex-col justify-between group relative transition-colors duration-300 ${
                    index < certificate.length - 1
                      ? "border-b border-gray-200/50 dark:border-zinc-800/50"
                      : ""
                  } hover:bg-red-500/5 dark:hover:bg-red-500/10`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                    {/* Certificate Info */}
                    <div className="flex items-center gap-3">

                      {/* Award Icon */}
                      <div className="p-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 group-hover:bg-red-500/20 transition-colors duration-300">
                        <Award size={20} />
                      </div>

                      {/* Title & Issuer */}
                      <div>
                        <h3 className="font-bold text-base text-gray-900 dark:text-white group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors">
                          {cert.title}
                        </h3>

                        <span className="text-sm font-medium text-gray-600 dark:text-zinc-400">
                          {cert.issuer}
                        </span>
                      </div>
                    </div>

                    {/* Date & Credential */}
                    <div className="flex items-center justify-between sm:justify-end gap-4">

                      {/* Date */}
                      <div className="flex items-center gap-1.5 text-xs font-mono text-gray-500 dark:text-zinc-400">
                        <Calendar size={13} />
                        <span>{cert.date}</span>
                      </div>

                      {/* Credential Link */}
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400 hover:underline"
                      >
                        Verify
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;