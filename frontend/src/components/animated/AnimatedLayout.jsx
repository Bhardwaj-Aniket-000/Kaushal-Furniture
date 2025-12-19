import { useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import GlobalEffects from "./GlobalEffects";
import AnimatedNavbar from "./AnimatedNavbar";
import AnimatedFooter from "./AnimatedFooter";
import PageTransition from "./PageTransition";

const AnimatedLayout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen">
      <GlobalEffects />
      <AnimatedNavbar />

      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <main className="pt-20">{children}</main>
        </PageTransition>
      </AnimatePresence>

      <AnimatedFooter />
    </div>
  );
};

export default AnimatedLayout;
