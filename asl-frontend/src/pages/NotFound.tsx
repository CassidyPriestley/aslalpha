import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div className="flex flex-col items-center w-full overflow-x-hidden">
      <section className="flex flex-col justify-center gap-10 w-ful<l h-screen px-8 md:px-16">
        <h1 className="text-6xl tracking-widest lg:text-8xl">
          404 - <span className="text-purple-600">Error</span>
        </h1>
        <h2 className="uppercase text-4xl tracking-wide">Page Not Found</h2>
        <p className="text-gray-600 text-lg">
          Your search has ventured beyond the 26 letters in the alphabet.
        </p>
        <Link
          to={"*"}
          className="w-[190px] text-center py-4 px-6 rounded-full text-md font-mono tracking-widest uppercase backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-md"
        >
          Back To Home
        </Link>
      </section>
    </div>
  );
};
