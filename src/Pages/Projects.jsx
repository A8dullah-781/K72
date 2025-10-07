import React from "react";
import ProjectCard from "../Components/Project/ProjectCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Projects = () => {

  const projectImg = [
    {
      image1:
        "https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960.jpg?w=1280&h=960&s=b5151821a8c0d9603263d7ec827bee9b",
      image2:
        "https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail.jpg?w=1280&h=960&s=650a04dfc31ad85bfc64c0ddccc83f1e",
    },
    {
      image1:
        "https://k72.ca/images/caseStudies/OKA/OKA_thumbnail.jpg?w=1280&h=960&s=c12c27c9db3c521e4c82a246a8d5c022",
      image2:
        "https://k72.ca/images/caseStudies/Opto_Reseau_Brand/opto_thumbnail2.jpg?w=1280&h=960&s=7f23d7d824eb04c784dcf51380fe3996",
    },
    {
      image1:
        "https://k72.ca/images/caseStudies/FRUITE/Fruite_thumbnail_bbq.jpg?w=1280&h=960&s=953c1f702bec28d66d07e95bc1261821",
      image2:
        "https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&h=290&s=4f8134f04fe18db7382b99cec63c95f5",
    },

    {
      image1:
        "https://k72.ca/images/caseStudies/SHELTON/thumbnailimage_shelton.jpg?w=1280&h=960&s=63d0eaa180cbc02d3ada285ad9ef1479",
      image2:
        "https://k72.ca/images/caseStudies/Opto/thumbnailimage_opto.jpg?w=1280&h=960&s=938f0bfb3de1ff2a2846b884eec2d757",
    },
  ];

  gsap.registerPlugin(ScrollTrigger)

useGSAP(() => {
  gsap.from(".hero", {
    height: '100px',              
    transformOrigin: "top",     
    ease: "power2.out",
    stagger: 0.3,
    scrollTrigger: {
      trigger: ".hero",
      start: "top 100%",
      end: "top -200%",
      scrub: true
    },
    stagger: 0.3
  });
});




  return (
    <div className="p-2">
      <div className="sm:pt-[55vh] pt-[60vh] ">
        <h2 className="lg:text-[8vw] text-[16vw] uppercase font-[font2]">Projects</h2>
      </div>
      <div className="lg:-mt-6 lol ">
        {projectImg.map((elem, idx) => {
           return  <div key={idx} className=" hero overflow-hidden w-full h-[70vh]  mb-2 flex flex-col lg:flex-row gap-2  ">
           <ProjectCard image1={elem.image1} image2={elem.image2} />
          </div>;
        })}
      </div>
    </div>
  );
};

export default Projects;
