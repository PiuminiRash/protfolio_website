import { icons } from "lucide-react";
import React, { useState } from "react";

// icons
import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaBootstrap,
  FaFigma,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiMysql,
  SiMongodb,
  SiPostman,
} from "react-icons/si";

//counter
import CountUp from "react-countup";

// Data
const aboutData = [
  {
    title: "SKILLS",
    info: [
      {
        title: "Programming Languages",
        icons: [<FaJava />, <FaPython />],
      },
      {
        title: "Web Development",
        icons: [
          <FaHtml5 />,
          <FaCss3 />,
          <FaJs />,
          <FaReact />,
         ],
      },
      {
        title: "UI/UX Design",
        icons: [<FaFigma />]
      },
      {
        title: "Database Management",
        icons: [<SiMysql /> , <SiMongodb />],
      },
    ],
  },
  {
    title: "EDUCATION",
    info: [
      {
        title: "Mahanama Collage Panadura",
        stage: "2009-2020",
      },
      {
        title: "Collage Of Fast Track Learning",
        stage: "2021-2022",
      },
      {
        title: "Cambridge College of British English",
        stage: "2023",
      },
      {
        title: "Institute Of Software Engineering",
        stage: "2023-2025",
      },
    ],
  },
];

const About = () => {
  const [index, setIndex] = useState(0);
  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left text-white">
      <div className="container mx-auto h-full flex flex-col items-center xl:flex-row gap-x-8">
        {/* Section Title */}
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="h2">
          Designing
          <span className="accent text-yellow-500"> intuitive </span>
          and stunning user experiences 
          </h2>
          <p className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0">
            I have been studying software engineering at th
            Institute of Software Engineering - IJSE for
            two years now and have been learning more about
            it through self-study, with a special interest in 
            ui/ux.
          </p>
          {/* counters */}
          <div className="hidden md:flex md:max-w-xl text-yellow-500 xl:max-w-none mx-auto xl:mx-0 mb-8 ">
            <div className="flex flex-1 text-yellow-500 xl:gap-x-6">
              {/* experiences */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-yellow-500 mb-2">
                  <CountUp start={0} end={2} duration={5}/> +
                </div>
                <div className="text-xs uppercase text-yellow-500 tracking-[1px] leading-[1.4] max-w-[100px]">Years of experience</div>
              </div>
              {/* Clients */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-yellow-500 mb-2">
                  <CountUp start={0} end={5} duration={5}/> +
                </div>
                <div className="text-xs text-yellow-500 uppercase tracking-[1px] leading-[1.4] max-w-[100px]">Skill In Develop</div>
              </div>
              {/* Project */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-yellow-500 mb-2">
                  <CountUp start={0} end={40} duration={5}/> +
                </div>
                <div className="text-xs text-yellow-500 uppercase tracking-[1px] leading-[1.4] max-w-[100px]">Finished Project</div>
              </div>
            </div>
          </div>
        </div>
        {/* info */}
        <div className="flex flex-col w-full xl:max-w-[30%] h-[360px]">
          <div className="flex gap-x-6 xl:gap-x-8 mx-auto xl:mx-0 mb-4 ">
            {aboutData.map((item, itemIndex) => {
              return (
                <div
                  key={itemIndex}
                  className={`${
                    index === itemIndex && 
                    'text-yellow-500 after:w-[100%] after:bg-yellow-500 after:transition-all after:duration-300'
                    } 'cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0`}
                    onClick={() => setIndex(itemIndex)}
                  >{item.title}
                </div>
              );
            })}
          </div>
          <div className="py-2 xl:py6 flex flex-col gap-y-4 items-center xl:items-start">
            {aboutData[index].info.map((item,itemIndex) => {
              return (
                <div 
                  key={itemIndex}
                  className="flex-1 flex flex-col md:flex-row max-w-max gap-x-2 items-center text-white/60">
                  {/* title */}
                  <div className="font-light mb-2 md:mb-0 items-center">
                    {item.title}
                  </div>
                  <div className="hidden md:flex">-</div>
                  <div className="flex">{item.stage}</div>
                  <div className="flex gap-x-4 left-0">
                    {/* icons */}
                    {item.icons?.map((icon,itemIndex) => {
                      return <div className="text-2xl text-white">{icon}</div>;
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;


