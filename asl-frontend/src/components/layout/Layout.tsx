import { Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Nav } from "./Nav";

export const Layout = () => (
  <div className="min-h-screen w-full overflow-x-hidden">
    <Nav />
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Outlet />
      </motion.main>
    </AnimatePresence>
  </div>
);
