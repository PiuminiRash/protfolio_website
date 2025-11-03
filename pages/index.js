import Image from "next/image";

//components
import ParticlesContainer from "../components/ParticlesContainer";
import ProjectsBtn from "../components/ProjectsBtn";
import { TypeAnimation } from "react-type-animation";

//framer motion
import { motion } from "framer-motion";

//variants
import { fadeIn } from "../variants";

const Home = () => {
  return (
    <div className="bg-black h-full relative">
      {/* text */}
      <div
        className="bg-gradient-to-r from-primary/10 via-black/30 to-black/10"
      >
        <div
          className="text-center flex flex-col justify-center xl:pt-40 xl:text-left h-full container mx-auto"
          style={{ padding: "10rem 1rem 0rem 1rem" }}
        >
          {/* title */}
          <motion.h1
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h1 text-white"
          >
            Hello, I'm{" "}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-yellow-500 to-yellow-500">
              <TypeAnimation
                sequence={[
                  "Piumini Rashmika",
                  1000,
                  "Web Developer",
                  1000,
                  "UI/UX Designer",
                  1000,
                ]}
                wrapper="span"
                speed={50}
                style={{ fontSize: "2rem", display: "inline-block" }}
                repeat={Infinity}
              />
            </span>
          </motion.h1>
          {/* subtitle */}
          <motion.p
            variants={fadeIn("down", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-sm xl:max-w-xl mx-auto xl:mx-0 mb-10 xl:mb-13"
          >
            "Creative UI/UX designer passionate about crafting intuitive,
            visually appealing digital experiences. Skilled in user research,
            wireframing, prototyping, and delivering designs that align with
            user needs and business goals."
          </motion.p>

          {/* Project Button */}
          <div
            className="flex justify-center xl:hidden relative"
            style={{ padding: "1rem" }}
          >
            <ProjectsBtn />
          </div>

          {/* Particles */}
          <motion.div
            variants={fadeIn("down", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="hidden xl:flex"
          ></motion.div>
          <ParticlesContainer />
        </div>
      </div>

      {/* Circular Image */}
      <div className="absolute top-1/2 right-[15%] transform -translate-y-1/2 flex items-center justify-center">
        <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-yellow-500 shadow-lg">
          <Image
           src="/avater.jpg" // Path to your image
           alt="Profile Picture"
           layout="fill"
           objectFit="cover"
         />
        </div>
      </div>

    </div>
  );
};

export default Home;
