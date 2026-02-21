import { Link } from "react-router-dom";
import { GiGearStickPattern } from "react-icons/gi";
import { FaReact } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaPython } from "react-icons/fa";
import { MdWavingHand } from "react-icons/md";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 0 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as any },
  },
};

export const Home = () => {
  const cardsRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(cardsRef, { once: true, amount: 0.2 }); //20% container is visible

  const techs = [
    {
      icon: <FaReact size={40} />,
      title: "React",
      desc: "The frontend is built with React and powered by Vite for fast development and optimized performance. It uses Axios to communicate seamlessly with the backend, enabling real-time ASL predictions and smooth gameplay.",
    },
    {
      icon: <FaPython size={40} />,
      title: "Python",
      desc: "The backend is developed with Python using FastAPI. It processes hand landmark data from the webcam and returns accurate ASL letter predictions. FastAPI provides reliable communication between the frontend and the model.",
    },
    {
      icon: <GiGearStickPattern size={40} />,
      title: "TensorFlow",
      desc: "The machine learning component uses TensorFlow and Keras to power an ASL alphabet recognition model trained on a Kaggle dataset. This integration of deep learning brings interactive sign language recognition to life.",
    },
    {
      icon: <RiTailwindCssFill size={40} />,
      title: "Tailwind CSS",
      desc: "The project’s design is crafted with Tailwind CSS. Designed for clarity and ease of use, the interface adapts responsively across all devices for a consistent user experience.",
    },
  ];

  return (
    <div className="flex flex-col items-center w-full overflow-x-hidden mb-20">
      {/* FIRST SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="flex flex-col justify-center gap-10 w-full h-screen px-8 md:px-16"
      >
        <h1 className="absolute top-24 left-1/2 -translate-x-1/2 z-50 text-center uppercase tracking-widest px-8 md:px-20 py-2 border border-slate-500 rounded-3xl shadow-xl">
          ASL Alphabet
        </h1>
        {/* INTRO */}
        <div className="flex flex-col max-w-8xl gap-10 max-h-screen">
          <h2 className="text-6xl lg:text-7xl md:w-2/3">
            Hello{" "}
            <span className="inline-flex items-center align-middle">
              <MdWavingHand className="inline-block ml-2" />
            </span>{" "}
            <span className="text-purple-700">ASL Alpha</span> is a small web
            app to help you learn the ASL{" "}
            <span className="text-purple-700">alphabet</span>.
          </h2>
          <div className="border-l-2 border-gray-400 pl-4 flex flex-col justify-center h-28 ml-10">
            <p className="text-base sm:text-md md:text-lg text-gray-400 leading-relaxed max-w-[350px]">
              This project is a full-stack American Sign Language (ASL) learning
              application.
            </p>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-wrap items-center gap-4 mt-4">
          <Link
            to="/asl-learn"
            className="w-[190px] text-center py-4 px-6 tracking-widest uppercase rounded-full text-md font-mono backdrop-blur-md bg-purple-600/80 hover:bg-purple-600 transition-all duration-300 hover:scale-105 shadow-md"
          >
            Get Learning
          </Link>

          <Link
            to="/asl-game"
            className="w-[190px] text-center py-4 px-6 rounded-full text-md font-mono tracking-widest uppercase backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-md"
          >
            Get Playing
          </Link>
        </div>
      </motion.section>

      {/* SECOND SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="flex flex-col gap-10 items-center w-full py-14 px-6 md:px-16 scroll-mt-20 bg-transparent"
      >
        <h2 className="text-center text-6xl">
          How it's <span className="text-purple-600/80">done</span>.
        </h2>
        <p className="text-center max-w-[500px] text-4xl text-gray-500 mb-10">
          An overview of the technology powering this simple and engaging ASL
          learning experience.
        </p>

        <motion.div
          ref={cardsRef}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="flex flex-col md:flex-row flex-wrap w-full justify-evenly gap-10 rounded-xl"
        >
          {techs.map((tech) => (
            <motion.div
              key={tech.title}
              variants={cardVariants}
              className="border border-gray-400 py-12 px-8  flex flex-col items-center gap-3 text-center
                 w-full sm:w-[300px] min-h-[300px]
                 rounded-xl bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-300"
            >
              {tech.icon}
              <h3 className="text-2xl font-semibold mb-2">{tech.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {tech.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </div>
  );
};
