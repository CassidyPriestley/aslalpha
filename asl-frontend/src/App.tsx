import { AllRoutes } from "./routers/AllRoutes";
import { ParallaxProvider } from "react-scroll-parallax";

function App() {
  return (
    <ParallaxProvider>
      <div className="min-h-screen w-full bg-gray-950 text-white relative overflow-hidden">
        <div className="relative z-10">
          <AllRoutes />
        </div>
      </div>
    </ParallaxProvider>
  );
}

export default App;
