import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

import contactImage from "../assets/Gemini4.png";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  // idle | sending | sent

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }

    setStatus("sending");

    // Demo submission
    setTimeout(() => {
      setStatus("sent");

      setTimeout(() => {
        setStatus("idle");

        setForm({
          name: "",
          email: "",
          message: "",
        });
      }, 2200);
    }, 1200);
  };

  const socials = [
    {
      label: "LinkedIn",
      href: " https://www.linkedin.com/in/suraj-bisht-a8846b332",
      icon: FaLinkedinIn,
    },
    {
      label: "GitHub",
      href: "https://github.com/SurajSingh8954",
      icon: FaGithub,
    },
    // {
    //   label: "Twitter",
    //   href: "https://twitter.com/",
    //   icon: FaTwitter,
    // },
  ];

  return (
    <section
      id="contact"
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
          absolute
          -top-32 left-1/4
          w-[450px] h-[450px]
          rounded-full
          bg-red-300/20
          dark:bg-red-600/10
          blur-[120px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          -bottom-32 right-0
          w-[400px] h-[400px]
          rounded-full
          bg-red-200/30
          dark:bg-red-500/10
          blur-[120px]
          pointer-events-none
        "
      />

      {/* MAIN CONTAINER */}

      <div className="relative z-10 container mx-auto px-5 sm:px-8 lg:px-14">

        {/* HEADING */}

        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <h2
            className="
              text-4xl sm:text-5xl
              font-bold tracking-tight
              text-gray-900 dark:text-white
            "
          >
            Get In{" "}
            <span className="text-red-500 dark:text-red-400">
              Touch
            </span>
          </h2>

          <p
            className="
              mt-3
              max-w-xl
              mx-auto
              text-sm sm:text-base
              text-gray-600 dark:text-gray-400
            "
          >
            Have a project in mind or want to work together?
            Feel free to send me a message.
          </p>
        </motion.div>

        {/* CONTENT */}

        <div
          className="
            max-w-5xl
            mx-auto
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-10
            lg:gap-16
            items-center
          "
        >

          {/* LEFT - CONTACT FORM */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form
              onSubmit={handleSubmit}
              className="
                relative
                rounded-3xl
                border
                border-gray-200/80
                dark:border-red-900/50
                bg-white/70
                dark:bg-[#19080d]/70
                backdrop-blur-xl
                p-6
                sm:p-8
                shadow-xl
                dark:shadow-black/20
              "
            >

              {/* FORM TITLE */}

              <div className="mb-7">
                <h3
                  className="
                    text-xl
                    font-semibold
                    text-gray-900
                    dark:text-white
                  "
                >
                  Send me a message
                </h3>

                <p
                  className="
                    mt-1
                    text-sm
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  I'll get back to you as soon as possible.
                </p>
              </div>


              {/* NAME */}

              <div className="mb-5">
                <label
                  htmlFor="name"
                  className="
                    block
                    mb-2
                    text-sm
                    font-medium
                    text-gray-700
                    dark:text-gray-300
                  "
                >
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="
                    w-full
                    h-13
                    px-4
                    rounded-xl
                    bg-gray-50
                    dark:bg-[#12090c]
                    border
                    border-gray-200
                    dark:border-zinc-800
                    text-gray-900
                    dark:text-white
                    placeholder-gray-400
                    outline-none
                    transition-all
                    duration-300
                    focus:border-red-400
                    dark:focus:border-red-500/70
                    focus:ring-2
                    focus:ring-red-500/10
                  "
                />
              </div>


              {/* EMAIL */}

              <div className="mb-5">
                <label
                  htmlFor="email"
                  className="
                    block
                    mb-2
                    text-sm
                    font-medium
                    text-gray-700
                    dark:text-gray-300
                  "
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="
                    w-full
                    h-13
                    px-4
                    rounded-xl
                    bg-gray-50
                    dark:bg-[#12090c]
                    border
                    border-gray-200
                    dark:border-zinc-800
                    text-gray-900
                    dark:text-white
                    placeholder-gray-400
                    outline-none
                    transition-all
                    duration-300
                    focus:border-red-400
                    dark:focus:border-red-500/70
                    focus:ring-2
                    focus:ring-red-500/10
                  "
                />
              </div>


              {/* MESSAGE */}

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="
                    block
                    mb-2
                    text-sm
                    font-medium
                    text-gray-700
                    dark:text-gray-300
                  "
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  className="
                    w-full
                    px-4
                    py-3.5
                    rounded-xl
                    bg-gray-50
                    dark:bg-[#12090c]
                    border
                    border-gray-200
                    dark:border-zinc-800
                    text-gray-900
                    dark:text-white
                    placeholder-gray-400
                    outline-none
                    resize-none
                    transition-all
                    duration-300
                    focus:border-red-400
                    dark:focus:border-red-500/70
                    focus:ring-2
                    focus:ring-red-500/10
                  "
                />
              </div>


              {/* SEND BUTTON */}

              <button
                type="submit"
                disabled={status !== "idle"}
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  px-7
                  py-3.5
                  rounded-xl
                  bg-red-500
                  hover:bg-red-600
                  dark:bg-red-500
                  dark:hover:bg-red-400
                  text-white
                  text-sm
                  font-semibold
                  shadow-lg
                  shadow-red-500/20
                  hover:shadow-red-500/30
                  hover:-translate-y-0.5
                  active:translate-y-0
                  transition-all
                  duration-300
                  disabled:opacity-80
                  disabled:cursor-not-allowed
                  disabled:hover:translate-y-0
                "
              >
                <AnimatePresence mode="wait" initial={false}>

                  {status === "idle" && (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Send size={17} />
                      Send Message
                    </motion.span>
                  )}

                  {status === "sending" && (
                    <motion.span
                      key="sending"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="inline-flex items-center gap-2"
                    >
                      <span
                        className="
                          w-4 h-4
                          border-2
                          border-white/40
                          border-t-white
                          rounded-full
                          animate-spin
                        "
                      />
                      Sending...
                    </motion.span>
                  )}

                  {status === "sent" && (
                    <motion.span
                      key="sent"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="inline-flex items-center gap-2"
                    >
                      <CheckCircle2 size={17} />
                      Message Sent!
                    </motion.span>
                  )}

                </AnimatePresence>
              </button>

            </form>
          </motion.div>


          {/* RIGHT - IMAGE + SOCIALS */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
              flex
              flex-col
              items-center
              justify-center
            "
          >

            {/* IMAGE AREA */}

            <div
              className="
                relative
                w-full
                h-[380px]
                sm:h-[450px]
                lg:h-[500px]
                flex
                items-end
                justify-center
              "
            >

              {/* Glow */}

              <div
                className="
                  absolute
                  bottom-10
                  w-64
                  h-64
                  rounded-full
                  bg-red-500/20
                  dark:bg-red-500/20
                  blur-[80px]
                "
              />

              {/* Character */}

              <motion.img
                src={contactImage}
                alt="Contact illustration"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                    relative
                    z-10
                    h-full
                    max-w-full
                    object-contain
                    -translate-x-8
                    sm:-translate-x-10
                    lg:-translate-x-2
                    drop-shadow-[0_25px_40px_rgba(0,0,0,0.45)]
"
              />

            </div>


            <div className="flex items-center justify-center gap-5 mt-1">
  {socials.map(({ label, href, icon: Icon }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="
        w-11 h-11
        rounded-full
        border
        border-gray-300
        dark:border-zinc-800
        bg-white/70
        dark:bg-black/20
        text-gray-600
        dark:text-gray-400
        flex
        items-center
        justify-center
        hover:text-red-500
        dark:hover:text-red-400
        hover:border-red-400
        dark:hover:border-red-500/50
        hover:-translate-y-1
        transition-all
        duration-300
      "
    >
      <Icon size={17} />
    </a>
  ))}
</div>


            {/* EMAIL */}

            <a
              href="mailto:surajbisht7992@gmail.com"
              className="
                mt-5
                inline-flex
                items-center
                gap-2
                text-sm
                font-medium
                text-gray-600
                dark:text-gray-400
                hover:text-red-500
                dark:hover:text-red-400
                transition-colors
              "
            >
              <FaEnvelope size={14} />
              surajbisht7992@gmail.com
            </a>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;