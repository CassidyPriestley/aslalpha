import { Routes, Route } from "react-router-dom";
import { Home, ASLLearn, ASLGame, NotFound } from "../pages";
import { Layout } from "../components";

export const AllRoutes = () => {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/asl-learn" element={<ASLLearn />} />
          <Route path="/asl-game" element={<ASLGame />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
};
