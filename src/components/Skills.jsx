import React from "react";

const Skills = () => {
  const skills = [
    { name: "HTML", percentage: 95, color: "#E34F26" },
    { name: "CSS", percentage: 85, color: "#1572B6" },
    { name: "JavaScript", percentage: 75, color: "#F7DF1E" },
    { name: "React JS", percentage: 80, color: "#61DAFB" },
    { name: "Node.js", percentage: 70, color: "#339933" },
    { name: "Express.js", percentage: 70, color: "#F05032" },
    { name: "MongoDB", percentage: 70, color: "#47A248" },
    { name: "Git & GitHub", percentage: 80, color: "#000000" },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center py-20 px-4 sm:px-6 overflow-hidden relative"
    >
      {/* Background Decorations */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl"></div>

      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto w-full relative z-10">

        {/* Section Heading */}
        <div
          className="text-center mb-16"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>

            <span className="text-sm font-medium dark:text-gray-300 text-gray-700">
              Expertise
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900">
            My{" "}
            <span className="text-red-500 dark:text-red-400">
              Skills
            </span>
          </h2>

          <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            I have a strong foundation in modern web development, with hands-on experience in HTML, CSS, JavaScript, React, Node.js, Express.js, Git & Github and MongoDB. I focus on writing clean, responsive, and practical code while continuously improving my skills.


          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10">

          {skills.map((skill, index) => {
            const radius = 60;
            const circumference = 2 * Math.PI * radius;

            const offset =
              circumference -
              (skill.percentage / 100) * circumference;

            const size = 150;

            return (
              <div
                key={index}
                className="flex flex-col items-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Skill Circle */}
                <div
                  className="relative"
                  style={{
                    width: size,
                    height: size,
                  }}
                >
                  <svg
                    className="transform -rotate-90"
                    width={size}
                    height={size}
                  >
                    {/* Background Circle */}
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="10"
                      className="dark:stroke-gray-700"
                    />

                    {/* Progress Circle */}
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke={skill.color}
                      strokeWidth="10"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                      style={{
                        transition:
                          "stroke-dashoffset 1.5s ease-in-out",
                      }}
                    />
                  </svg>

                  {/* Percentage */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold dark:text-white text-gray-900">
                      {skill.percentage}%
                    </span>
                  </div>
                </div>

                {/* Skill Name */}
                <h3 className="mt-4 text-base font-semibold text-center dark:text-gray-200 text-gray-900">
                  {skill.name}
                </h3>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Skills;
