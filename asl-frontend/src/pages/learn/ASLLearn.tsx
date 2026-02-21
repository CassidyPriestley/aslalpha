import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaLongArrowAltRight } from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { ASLCarousel, ASLWebcamPredictor } from "../../components";
import { motion } from "framer-motion";

export const ASLLearn = () => {
  const [targetLetter, setTargetLetter] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>("");

  useEffect(() => {
    if (!targetLetter || !prediction) return;
    if (prediction.toUpperCase() === targetLetter.toUpperCase()) {
      setFeedback("Correct!");
      console.log("YAY!!!");
    } else {
      setFeedback("Not quite, try again!");
      console.log("Nope!");
    }
  }, [prediction, targetLetter]);

  return (
    <div className="flex flex-col items-center w-full overflow-x-hidden mb-20">
      {/* FIRST SECTION (Landing) */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="flex flex-col justify-center gap-10 w-full h-screen px-8 md:px-16"
      >
        <h1 className="absolute top-24 left-1/2 -translate-x-1/2 z-50 text-center uppercase tracking-widest px-8 md:px-20 py-2 border border-slate-500 rounded-3xl shadow-xl">
          ASL Alphabet
        </h1>

        <h2 className="text-6xl md:text-8xl md:w-2/3">
          Let's Learn the <span className="text-purple-700">ASL Alphabet</span>
        </h2>

        <div className="border-l-2 border-gray-400 pl-4 flex flex-col justify-center h-72 md:h-40 ml-10">
          <h2 className="uppercase text-lg tracking-widest text-gray-100 mb-5">
            Let's see how things work...
          </h2>
          <p className="text-base sm:text-md md:text-lg text-gray-400 leading-relaxed max-w-[500px]">
            Choose a letter to view its ASL sign and practice along with your
            webcam. The webcam border provides instant feedback: Green for
            correct signs and Red for adjustments.
          </p>
        </div>

        <Link
          to={"/asl-game"}
          className="flex items-center gap-3
          px-6 py-3 w-[240px] text-center rounded-full font-mono tracking-widest uppercase text-white text-lg 
          backdrop-blur-md bg-purple-600/80 hover:bg-purple-600 shadow-lg 
          hover:bg-white/20 duration-300 hover:scale-105 transition-all"
        >
          Go To Play <FaLongArrowAltRight size={20} />
        </Link>
      </motion.section>
      {/* SECOND SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="flex flex-col gap-10 items-center w-full px-6 md:px-16 scroll-mt-20 bg-transparent"
      >
        <h2 className="text-center text-6xl">
          Lets get started <span className="text-purple-700">practing</span>!
        </h2>
        <p className="text-center max-w-[500px] text-3xl text-gray-500">
          Click a letter, give the camera access, and practice signing your
          choosen letter to the camera
        </p>

        <div className="w-full md:py-auto max-w-7xl flex justify-center">
          <ASLCarousel
            setTargetLetter={setTargetLetter}
            setPrediction={setPrediction}
            setFeedback={setFeedback}
          />
        </div>

        <div className="flex flex-col-reverse md:flex-row md:items-stretch md:justify-between gap-10 mt-10 w-full max-w-7xl">
          {/*RIGHT (Webcam + Keyboard) */}
          <div className="flex flex-col w-full md:flex-row md:w-3/5">
            <div className="relative w-full">
              <ASLWebcamPredictor
                onPrediction={setPrediction}
                feedback={feedback}
              />
            </div>
          </div>

          {/* LEFT */}
          <div
            className="flex flex-col md:flex-1 
      md:justify-between md:max-h-full 
      overflow-visible md:overflow-hidden"
          >
            <div>
              <h2 className="text-3xl uppercase tracking-widest mb-4 text-white">
                Try Signing:{" "}
                <span className="text-gray-400">{targetLetter ?? ""}</span>
              </h2>

              {targetLetter ? (
                <img
                  src={`/images/letters_labels/${targetLetter}.png`}
                  alt={`ASL ${targetLetter}`}
                  className="w-full h-auto text-center rounded-xl object-contain py-auto"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full text-center flex items-center justify-center my-auto">
                  <span className="text-gray-700 text-xl tracking-widest">
                    Choose a letter above
                  </span>
                </div>
              )}
              <div className="w-full h-auto text-center rounded-xl py-auto"></div>
            </div>

            <p className="text-gray-400 mt-6 max-w-[500px]">
              <span className="font-bold text-white">
                <BsStars size={20} className="inline align-middle mr-1" />
                Pro Tip:
              </span>{" "}
              Camera shy? If your hand isn’t being detected, move it gently so
              the camera gets a full view of your sign.
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
