import { useCallback, useEffect, useState } from "react";
import { ASLWebcamPredictor } from "../../components";
import { Link } from "react-router-dom";
import { FaLongArrowAltRight } from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { motion } from "framer-motion";

export const ASLGame = () => {
  const [activeGame, setActiveGame] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [targetLetter, setTargetLetter] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>("");

  const [timerDuration, setTimerDuration] = useState<number | null>(null);

  const [remainingTime, setRemainingTime] = useState<number>(0);
  const [letters, setLetters] = useState<string[]>([]);
  const [_currentIdx, setCurrentIdx] = useState<number>(0);

  const [score, setScore] = useState(0);
  const [skipsLeft, setSkipsLeft] = useState<number>(3);
  const [skippedLetters, setSkippedLetters] = useState<string[]>([]);
  const [gameOver, setGameOver] = useState<boolean>(false);

  // START GAME
  const startGame = () => {
    if (!timerDuration) return;

    const shuffled = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
      .split("")
      .sort(() => Math.random() - 0.5)
      .slice(0, 26);

    setLetters(shuffled);
    setCurrentIdx(0);
    setTargetLetter(shuffled[0]);
    setScore(0);
    setSkippedLetters([]);
    setFeedback("");
    setActiveGame(true);
    setRemainingTime(timerDuration);
    setGameOver(false);
  };

  // TIMER COUNTDOWN
  useEffect(() => {
    if (!activeGame || remainingTime <= 0 || isPaused) return;
    const interval = setInterval(() => {
      setRemainingTime((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [activeGame, remainingTime, isPaused]);
  // TIMER END
  useEffect(() => {
    if (remainingTime <= 0 && activeGame) {
      endGame();
      console.log("Game is Over");
    }
  }, [remainingTime, activeGame]);

  const endGame = useCallback(() => {
    setActiveGame(false);
    setGameOver(true);
  }, []);

  // NEW PREDICTION
  useEffect(() => {
    if (!prediction || !targetLetter || !activeGame || isPaused) return;

    // NO PREDICITION -- CLEAR FEEDBACK
    if (!prediction) {
      setFeedback("");
      return;
    }

    if (!/^[A-Z]$/i.test(prediction)) return;

    if (prediction.toUpperCase() === targetLetter.toUpperCase()) {
      setFeedback("Correct!");
      setScore((s) => s + 1);
      nextLetter();
    } else {
      setFeedback("Not quite, try again!");
    }
  }, [prediction, targetLetter, activeGame, isPaused]);

  const nextLetter = useCallback(() => {
    setTimeout(() => {
      setFeedback("");

      // MOVE TO NEXR INDEX
      setCurrentIdx((prevIdx) => {
        const nextIdx = prevIdx + 1;

        if (nextIdx < letters.length) {
          setTargetLetter(letters[nextIdx]);
          return nextIdx;
        }

        // RESHUFFLE IF LETTERS RUN OUT BEFORE TIMER ENDS
        if (remainingTime > 0) {
          const newLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
            .split("")
            .sort(() => Math.random() - 0.5)
            .slice(0, 26);
          setLetters(newLetters);
          setCurrentIdx(0);
          setTargetLetter(newLetters[0]);
          return 0;
        }

        endGame();
        return prevIdx;
      });
    }, 2000);
  }, [letters, remainingTime, endGame]);

  const skipLetter = () => {
    if (skipsLeft <= 0 || !targetLetter) return;
    setSkippedLetters((prev) => [...prev, targetLetter]);
    setSkipsLeft((s) => s - 1);
    nextLetter();
  };

  // RESET GAME
  const resetGame = () => {
    setActiveGame(false);
    setIsPaused(false);
    setTargetLetter(null);
    setPrediction(null);
    setFeedback("");
    setTimerDuration(null);
    setRemainingTime(0);
    setLetters([]);
    setCurrentIdx(0);
    setScore(0);
    setSkipsLeft(3);
    setSkippedLetters([]);
    setGameOver(false);
  };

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

        <h2 className="text-6xl md:text-8xl md:w-2/3">
          Let's Play the <span className="text-purple-700">ASL Alphabet</span>{" "}
          Game
        </h2>

        <div className="border-l-2 border-gray-400 pl-4 flex flex-col justify-center h-72 md:h-40 ml-10">
          <h2 className="uppercase text-lg tracking-widest text-gray-100 mb-5">
            Rules...
          </h2>
          <p className="text-base sm:text-md md:text-lg text-gray-400 leading-relaxed max-w-[500px]">
            Pick your game settings by choosing the number of letters and timer
            length. When the game starts, give your camera permission, and a
            random letter will pop up for you to sign! You’ll earn points for
            each correct sign and can skip up to three tricky letters.
          </p>
        </div>
        <Link
          to={"/asl-learn"}
          className="flex items-center gap-3
              px-6 py-3 w-[240px] text-center font-mono tracking-widest uppercase rounded-full text-white text-lg
              backdrop-blur-md bg-purple-600/80 hover:bg-purple-600 shadow-lg 
              hover:bg-white/20 duration-300 hover:scale-105 transition-all
            "
        >
          Go to Learn <FaLongArrowAltRight />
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
          Ready to <span className="text-purple-700">play</span>?
        </h2>
        <p className="text-center max-w-[500px] text-3xl text-gray-500">
          Enable camera access then customize you game settings below and start
          the game!
        </p>

        <div className="flex flex-col items-center lg:flex-row lg:items-stretch gap-10 mt-6 w-full max-w-7xl">
          {/* RIGHT SIDE/TOP: WEBCAM */}
          <div className="flex flex-col w-full md:flex-row md:w-3/5">
            <div className="relative w-full">
              <ASLWebcamPredictor
                onPrediction={setPrediction}
                feedback={feedback}
              />
              {/* PAUSED OVERLAY */}
              {isPaused && (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center 
      backdrop-blur-sm bg-black/60 text-white text-2xl font-semibold 
      rounded-lg z-20"
                >
                  <p>Game Paused</p>
                  <p className="text-sm text-gray-300 mt-2">
                    Click Resume to continue
                  </p>
                </div>
              )}
            </div>
          </div>
          {/* LEFT SIDE/BOTTOM: GAME INFO */}
          <div className="flex flex-col justify-between h-full lg:h-auto items-center lg:items-start gap-10 lg:w-2/5">
            {/* TOP: GAME SETTINGS */}
            {!activeGame && (
              <div className="flex flex-col gap-3">
                <h2 className="text-2xl text-center pt-7 mb-4 uppercase tracking-widest">
                  ASL Game Settings
                </h2>
                <div className="flex gap-6 mb-4 flex-wrap justify-center">
                  {[30, 60, 120, 300].map((sec) => (
                    <button
                      key={sec}
                      disabled={activeGame}
                      onClick={() => setTimerDuration(sec)}
                      className={`px-4 py-2 rounded-xl transition-all duration-300 backdrop-blur-md border ${
                        timerDuration === sec
                          ? "bg-gradient-to-br from-green-400/40 to-blue-400/40 text-white border-white/30 shadow-[0_0_15px_rgba(0,255,200,0.4)]"
                          : "bg-white/10 text-white border-white/20 hover:bg-white/20 hover:shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                      } ${activeGame ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      {sec === 120
                        ? "2 mins"
                        : sec === 300
                        ? "5 mins"
                        : `${sec} secs`}
                    </button>
                  ))}
                </div>

                <div className="flex justify-center mb-4">
                  <button
                    className={`px-6 py-3 w-[180px] rounded-full text-white text-lg font-semibold  
          backdrop-blur-md bg-white/10 border border-white/20 shadow-lg 
          hover:bg-white/20 duration-300 hover:scale-105 transition-all ${
            activeGame ? "opacity-50 cursor-not-allowed" : ""
          }`}
                    onClick={startGame}
                    disabled={!timerDuration || activeGame}
                  >
                    Start Game
                  </button>
                </div>
              </div>
            )}

            {/* MIDDLE: LIVE GAME PANEL */}
            {activeGame && (
              <div className="flex flex-col text-gray-100 p-4 w-full md:px-24 lg:px-0">
                <h2 className="text-4xl mb-5 uppercase tracking-widest font-light">
                  Sign: <span className="text-purple-400">{targetLetter}</span>
                </h2>
                <p className="text-lg uppercase tracking-widest">
                  Time left:{" "}
                  <span className="text-gray-400 lowercase">
                    {remainingTime}secs
                  </span>
                </p>
                <p className="text-lg uppercase tracking-widest">
                  Score: <span className="text-gray-400">{score}</span>
                </p>
                <div className="flex justify-between text-lg uppercase tracking-widest w-full">
                  <span>
                    Skips left:{" "}
                    <span className="text-gray-400">{skipsLeft}</span>
                  </span>
                  <span className="text-gray-400">
                    {skippedLetters.map((l, i) => (
                      <span key={l}>
                        {l}
                        {i < skippedLetters.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </span>
                </div>

                {feedback && (
                  <p
                    className={`text-xl font-semibold transition-all ${
                      feedback === "Correct!"
                        ? "text-green-400 animate-pulse"
                        : "text-red-400 animate-pulse"
                    }`}
                  >
                    {feedback}
                  </p>
                )}

                <div className="flex gap-3 justify-between mt-4">
                  <button
                    className="px-2 py-2 w-[150px] rounded-xl text-white text-xl font-semibold  
          backdrop-blur-md bg-white/10 border border-white/20 shadow-lg 
          hover:bg-white/20 duration-300 hover:scale-105 transition-all"
                    onClick={skipLetter}
                    disabled={skipsLeft <= 0}
                  >
                    Skip
                  </button>
                  <button
                    className="px-2 py-2 w-[150px] rounded-xl text-white text-xl font-semibold  
          backdrop-blur-md bg-white/10 border border-white/20 shadow-lg 
          hover:bg-white/20 duration-300 hover:scale-105 transition-all"
                    onClick={() => setIsPaused((p) => !p)}
                  >
                    {isPaused ? "Resume" : "Pause"}
                  </button>
                </div>
              </div>
            )}

            {/* BOTTOM: PRO TIP */}
            <div className="text-gray-400 md:px-24 lg:px-0 text-xl">
              <span className="font-bold text-white inline-flex items-center gap-1">
                <BsStars size={20} className="inline-block" />
                Pro tip:
              </span>{" "}
              If the camera isn’t recognizing your hand, adjust your angle or
              lighting and slowly rotate your hand so all parts of your sign are
              visible.
            </div>
          </div>
        </div>
      </motion.section>

      {gameOver && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/60">
          <div className="relative bg-white/10 border border-white/20 backdrop-blur-2xl rounded-3xl p-8 max-w-lg w-[90%] text-center shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setGameOver(false)}
              className="absolute top-3 right-4 text-white text-2xl hover:text-gray-300 transition"
            >
              &times;
            </button>

            <h2 className="text-4xl font-bold mb-4 text-slate-100 uppercase tracking-[5px]">
              Game Over
            </h2>

            <p className="text-lg text-gray-300 mb-2">
              You got{" "}
              <span className="text-green-400 font-semibold">{score}</span> out
              of{" "}
              <span className="text-blue-400 font-semibold">
                {letters.length}
              </span>{" "}
              letters right.
            </p>

            {skippedLetters.length > 0 && (
              <p className="mt-2 text-gray-400 text-md">
                Skipped Letters: {skippedLetters.join(", ")}
              </p>
            )}

            <div className="mt-6 flex flex-col sm:flex-row gap-2 md:gap-10 justify-center">
              <button
                className="p-2 rounded-xl text-white text-lg font-semibold  
          backdrop-blur-md bg-white/10 border border-white/20 shadow-lg 
          hover:bg-white/20 duration-300 hover:scale-105 transition-all"
                onClick={() => {
                  setGameOver(false);

                  setTimerDuration(null);
                }}
              >
                Play Again
              </button>

              <button
                className="p-2 rounded-xl text-white text-lg font-semibold  
          backdrop-blur-md bg-white/10 border border-white/20 shadow-lg 
          hover:bg-white/20 duration-300 hover:scale-105 transition-all"
                onClick={() => resetGame()}
              >
                Reset Game
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
