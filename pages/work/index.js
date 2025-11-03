import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Work = () => {
  const [index, setIndex] = useState(0); // Active tab index
  const [visibleIndex, setVisibleIndex] = useState(0); // Starting index of visible projects

  const workData = [
    {
      title: "Web",
      info: [
        { title: "Project 1", image: "/images/project1.jpg", link: "https://example.com/project1" },
        { title: "Project 2", image: "/images/project2.jpg", link: "https://example.com/project2" },
        { title: "Project 3", image: "/images/project3.jpg", link: "https://example.com/project3" },
        { title: "Project 4", image: "/images/project4.jpg", link: "https://example.com/project4" },
      ],
    },
    {
      title: "CRUD",
      info: [
        { title: "User Management", image: "/images/crud1.jpg", link: "https://example.com/crud1" },
        { title: "Inventory System", image: "/images/crud2.jpg", link: "https://example.com/crud2" },
        { title: "Order Management", image: "/images/crud3.jpg", link: "https://example.com/crud3" },
        { title: "Employee Management", image: "/images/crud4.jpg", link: "https://example.com/crud4" },
      ],
    },
    {
      title: "Figma",
      info: [
        { title: "Trevel Lanka", image: "travelWeb.png", link: "https://example.com/figma1" },
        { title: "Salon Ishu", image: "salonIshu.png", link: "https://example.com/figma2" },
        { title: "World Arrack", image: "worldArrack.png", link: "https://example.com/figma3" },
        { title: "Responsive Design", image: "/images/figma4.jpg", link: "https://example.com/figma4" },
      ],
    },
  ];

  const projectsPerPage = 3; // Number of projects visible at a time
  const currentProjects = workData[index].info.slice(
    visibleIndex,
    visibleIndex + projectsPerPage
  );

  const canSlideLeft = visibleIndex > 0;
  const canSlideRight = visibleIndex + projectsPerPage < workData[index].info.length;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white px-4">
      <div className="flex flex-col w-full xl:max-w-[70%]">
        {/* Tabs */}
        <div className="flex justify-center gap-x-6 xl:gap-x-8 mb-8">
          {workData.map((item, itemIndex) => (
            <div
              key={itemIndex}
              className={`${
                index === itemIndex &&
                "text-yellow-500 after:w-[100%] after:bg-yellow-500 after:transition-all after:duration-300"
              } cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0`}
              onClick={() => {
                setIndex(itemIndex);
                setVisibleIndex(0); // Reset carousel to the first slide on tab change
              }}
            >
              {item.title}
            </div>
          ))}
        </div>

        {/* Carousel with Arrow Controls */}
        <div className="relative w-full">
          {/* Left Arrow */}
          <button
            className={`absolute left-4 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-3 rounded-full hover:bg-yellow-500 ${
              !canSlideLeft && "opacity-50 cursor-not-allowed"
            }`}
            onClick={() => canSlideLeft && setVisibleIndex(visibleIndex - 1)}
            disabled={!canSlideLeft}
            style={{ zIndex: 10 }}  /* Ensures visibility above other elements */
          >
            <ChevronLeft size={24} />
          </button>

          {/* Projects */}
          <div className="grid grid-cols-3 gap-6">
            {currentProjects.map((item, itemIndex) => (
              <div
                key={itemIndex}
                className="relative group w-full h-64 flex items-center justify-center overflow-hidden bg-gray-800"
              >
                {/* Image with link */}
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="w-full h-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-lg font-semibold">
                      {item.title}
                    </span>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-3 rounded-full hover:bg-yellow-500 ${
              !canSlideRight && "opacity-50 cursor-not-allowed"
            }`}
            onClick={() => canSlideRight && setVisibleIndex(visibleIndex + 1)}
            disabled={!canSlideRight}
            style={{ zIndex: 10 }}  /* Ensures visibility above other elements */
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Work;
