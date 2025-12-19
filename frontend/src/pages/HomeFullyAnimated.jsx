import GlobalEffects from "../components/animated/GlobalEffects";
import AnimatedNavbar from "../components/animated/AnimatedNavbar";
import AnimatedHero from "../components/animated/AnimatedHero";
import AnimatedAbout from "../components/animated/AnimatedAbout";
import AnimatedProducts from "../components/animated/AnimatedProducts";
import AnimatedStats from "../components/animated/AnimatedStats";
import AnimatedContact from "../components/animated/AnimatedContact";
import AnimatedFooter from "../components/animated/AnimatedFooter";

const HomeFullyAnimated = () => {
  return (
    <div className="relative min-h-screen">
      <main>
        <AnimatedHero />
        <AnimatedAbout />
        <AnimatedProducts />
        <AnimatedStats />
        <AnimatedContact />
      </main>
    </div>
  );
};

export default HomeFullyAnimated;
