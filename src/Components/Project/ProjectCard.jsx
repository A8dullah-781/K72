import React from "react";

const ProjectCard = (props) => {
  return (
  <>
      <div className="  w-full  lg:w-1/2 relative group overflow-hidden hover:rounded-[6vw] h-full ">
        <img
          className="h-full  w-full object-cover "
          src={props.image1}
          alt=""
        />
        <div className="opacity-0 group-hover:opacity-100 transition duration-500 absolute top-0 left-0 h-full w-full  flex justify-center items-center hover:bg-black/50 ">
          <h2 className="text-white rounded-full border-2 pt-1 px-2 text-4xl uppercase font-[font2] border-white transition">
            view project
          </h2>

        </div>
      </div>
      <div className="w-full  lg:w-1/2 relative group overflow-hidden hover:rounded-[6vw] h-full ">
        <img
          className="h-full  w-full object-cover "
          src={props.image2}
          alt=""
        />
        <div className="opacity-0 group-hover:opacity-100 transition duration-500 absolute top-0 left-0 h-full w-full  flex justify-center items-center hover:bg-black/50 ">
          <h2 className="text-white rounded-full border-2 pt-1 px-2 text-4xl uppercase font-[font2] border-white transition">
            view project
          </h2>

        </div>
      </div>
  </>
  );
};

export default ProjectCard;
