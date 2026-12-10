import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import project1 from "../assets/Project-1.png";
import project2 from "../assets/Project-2.png";
import project3 from "../assets/Project-3.png";
import project4 from "../assets/Project-4.png";
import project5 from "../assets/project5.jpg";
import project6 from "../assets/project6.jpg";


// PROJECT DATA

const projects = [
  {
    id: 1,
    title: "AI Virtual Assistant",
    description:
      "An intelligent virtual assistant with voice interaction, AI responses and a modern interface.",
    image: project1,
    technologies: ["React JS", "Node JS", "MongoDB"],
    github: "https://github.com/SurajSingh8954/Virtual-Assistant.git",
    live: "https://virtual-assistant-98lc.onrender.com/signup",
  },

  {
    id: 2,
    title: "StartupFinder",
    description:
      "A platform for discovering startups and connecting people with similar startup interests.",
    image: project2,
    technologies: ["React JS", "Express JS", "MongoDB"],
    github: "https://github.com/SurajSingh8954/Startup-Finder.git",
    live: "https://surajsingh8954.github.io/Startup-Finder/index.html",
  },

  {
    id: 3,
    title: "Power-Drive EV",
    description:
      "A modern electric vehicle website with a responsive design and interactive user interface.",
    image: project3,
    technologies: ["React JS", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/SurajSingh8954/Power-Drive.git",
    live: "https://power-drive-seven.vercel.app/",
  },

  {
    id: 4,
    title: "PowerFit Gym",
    description:
      "A responsive fitness website with a modern interface and interactive user experience.",
    image: project4,
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/SurajSingh8954/Gym09.git",
    live: "https://surajsingh8954.github.io/Gym09/",
  },

  // {
  //   id: 5,
  //   title: "SkillSwap",
  //   description:
  //     "A platform concept that helps students connect, exchange skills and learn from each other.",
  //   image: project5,
  //   technologies: ["React JS", "Node JS", "MongoDB"],
  //   github: "#",
  //   live: "#",
  // },

  // {
  //   id: 6,
  //   title: "Movie App",
  //   description:
  //     "A movie discovery application where users can explore movies and view useful information.",
  //   image: project6,
  //   technologies: ["React JS", "API", "Tailwind CSS"],
  //   github: "#",
  //   live: "#",
  // },

];


// PROJECT CARD

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="
        group overflow-hidden rounded-2xl
        border border-gray-200/70 dark:border-red-900/50
        bg-white/90 dark:bg-[#21070d]/80
        backdrop-blur-md
        shadow-sm dark:shadow-none
        hover:border-red-400 dark:hover:border-red-500/60
        transition-all duration-300
      "
    >
      {/* IMAGE */}
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="
            w-full h-full object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        {/* Image overlay */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-t from-black/50 to-transparent
            opacity-0 group-hover:opacity-100
            transition-opacity duration-300
          "
        />
      </div>

      {/* CONTENT */}
      <div className="p-5">

        {/* TITLE */}
        <h3
          className="
            text-lg font-bold
            text-gray-900 dark:text-white
            mb-2
          "
        >
          {project.title}
        </h3>

        {/* DESCRIPTION */}
        <p
          className="
            text-xs leading-relaxed
            text-gray-600 dark:text-gray-400
            min-h-[40px]
          "
        >
          {project.description}
        </p>

        {/* TECHNOLOGIES */}
        <div className="flex flex-wrap gap-2 mt-5">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="
                px-2.5 py-1
                rounded-full
                text-[10px] font-medium
                bg-red-100 text-red-600
                dark:bg-red-500/10 dark:text-red-300
              "
            >
              {technology}
            </span>
          ))}
        </div>

        {/* DIVIDER */}
        <div
          className="
            my-4
            border-t
            border-gray-200 dark:border-red-900/40
          "
        />

        {/* LINKS */}
        <div className="flex items-center gap-5">

          {/* GITHUB */}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2
              text-xs font-medium
              text-gray-700 dark:text-gray-300
              hover:text-red-500 dark:hover:text-red-400
              transition-colors duration-300
            "
          >
            <FaGithub size={15} />
            Code
          </a>

          {/* LIVE DEMO */}
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2
              text-xs font-medium
              text-gray-700 dark:text-gray-300
              hover:text-red-500 dark:hover:text-red-400
              transition-colors duration-300
            "
          >
            <ExternalLink size={14} />
            Live Demo
          </a>

        </div>
      </div>
    </motion.div>
  );
};


// PROJECTS
const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const desktopVisible = 3;

  // NEXT
  const nextProjects = () => {
    setCurrentIndex((prev) => {
      if (prev >= projects.length - desktopVisible) {
        return 0;
      }

      return prev + 1;
    });
  };

  // PREVIOUS

  const previousProjects = () => {
    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return projects.length - desktopVisible;
      }

      return prev - 1;
    });
  };

  // MOBILE NEXT

  const mobileNext = () => {
    setCurrentIndex((prev) =>
      prev >= projects.length - 1 ? 0 : prev + 1
    );
  };

  // MOBILE PREVIOUS

  const mobilePrevious = () => {
    setCurrentIndex((prev) =>
      prev <= 0 ? projects.length - 1 : prev - 1
    );
  };

  return (
    <section
      id="projects"
      className="
        relative min-h-screen overflow-hidden
        py-16 sm:py-20 lg:py-24
        bg-gradient-to-br
        from-gray-50 via-red-50 to-red-100
        dark:from-[#180006]
        dark:via-[#45000d]
        dark:to-[#850015]
        transition-colors duration-500
      "
    >

      {/* BACKGROUND GLOW */}

      <div
        className="
          absolute -top-32 left-1/4
          w-[450px] h-[450px]
          rounded-full
          bg-red-300/20 dark:bg-red-600/10
          blur-[120px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute -bottom-32 right-0
          w-[400px] h-[400px]
          rounded-full
          bg-red-200/30 dark:bg-red-500/10
          blur-[120px]
          pointer-events-none
        "
      />


      {/*  CONTAINER */}

      <div className="relative z-10 container mx-auto px-5 sm:px-8 lg:px-14">


        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            flex items-center
            justify-between
            mb-10 sm:mb-12
          "
        >

          {/* TITLE */}

          <h2
            className="
              text-4xl sm:text-5xl
              font-bold tracking-tight
              text-gray-900 dark:text-white
            "
          >
            My{" "}
            <span className="text-red-500 dark:text-red-400">
              Projects
            </span>
          </h2>


          {/* ARROWS */}

          <div className="flex items-center gap-3">

            {/* PREVIOUS */}

            <button
              onClick={previousProjects}
              aria-label="Previous projects"
              className="
                w-11 h-11 sm:w-12 sm:h-12
                rounded-full
                border
                border-red-400 dark:border-red-400
                text-red-500 dark:text-red-300
                flex items-center justify-center
                hover:bg-red-500/10
                dark:hover:bg-red-500/20
                hover:scale-105
                transition-all duration-300
              "
            >
              <ChevronLeft size={22} />
            </button>


            {/* NEXT */}

            <button
              onClick={nextProjects}
              aria-label="Next projects"
              className="
                w-11 h-11 sm:w-12 sm:h-12
                rounded-full
                border
                border-gray-700 dark:border-white/80
                text-gray-700 dark:text-white
                flex items-center justify-center
                hover:bg-black/5
                dark:hover:bg-white/10
                hover:scale-105
                transition-all duration-300
              "
            >
              <ChevronRight size={22} />
            </button>

          </div>

        </motion.div>


        {/* DESKTOP PROJECTS */}

        <div className="hidden md:block overflow-hidden">

          <AnimatePresence mode="wait">

            <motion.div
              key={currentIndex}
              initial={{
                opacity: 0,
                x: 40,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -40,
              }}
              transition={{
                duration: 0.4,
              }}
              className="grid grid-cols-3 gap-6"
            >

              {projects
                .slice(
                  currentIndex,
                  currentIndex + desktopVisible
                )
                .map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                  />
                ))}

            </motion.div>

          </AnimatePresence>

        </div>


        {/* MOBILE PROJECT */}

        <div className="md:hidden">

          <AnimatePresence mode="wait">

            <motion.div
              key={currentIndex}
              initial={{
                opacity: 0,
                x: 30,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -30,
              }}
              transition={{
                duration: 0.35,
              }}
            >

              <ProjectCard
                project={projects[currentIndex]}
              />

            </motion.div>

          </AnimatePresence>


          {/* MOBILE ARROWS */}

          <div className="flex justify-center gap-4 mt-6">

            <button
              onClick={mobilePrevious}
              aria-label="Previous project"
              className="
                w-10 h-10
                rounded-full
                border
                border-gray-400 dark:border-white/30
                text-gray-700 dark:text-white
                flex items-center justify-center
                hover:border-red-500
                hover:text-red-500
                transition-all duration-300
              "
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={mobileNext}
              aria-label="Next project"
              className="
                w-10 h-10
                rounded-full
                border
                border-gray-400 dark:border-white/30
                text-gray-700 dark:text-white
                flex items-center justify-center
                hover:border-red-500
                hover:text-red-500
                transition-all duration-300
              "
            >
              <ChevronRight size={20} />
            </button>

          </div>

        </div>


        {/* PROJECT INDICATORS */}

        <div className="flex justify-center gap-2 mt-8">

          {projects.slice(0, projects.length - 2).map(
            (_, index) => (

              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Project ${index + 1}`}
                className={`
                  h-1.5 rounded-full
                  transition-all duration-300
                  ${
                    currentIndex === index
                      ? "w-8 bg-red-500"
                      : "w-2 bg-gray-400 dark:bg-white/30"
                  }
                `}
              />

            )
          )}

        </div>

      </div>

    </section>
  );
};

export default Projects;