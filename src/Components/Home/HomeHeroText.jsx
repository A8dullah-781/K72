import React from "react";
import Video from "../../Components/Home/Video.jsx";

const HomeHeroText = () => {
  return (
    <div className="font-[font2]  text-center">
      <div className="text-[9vw] lg:text-[7vw] pt-25 xl:pt-2 flex items-center justify-center uppercase leading-[8vw]">The spark for</div>

      <div className="text-[9vw] flex items-center justify-center uppercase leading-[8vw]">
        all
        <div className="h-[7vw] rounded-full overflow-hidden w-[16vw] mx-2">
          <Video />
        </div>
        things
      </div>

      <div className="text-[9vw] flex items-center justify-center uppercase leading-[8vw]">creative</div>
    </div>
  );
};

export default HomeHeroText;
