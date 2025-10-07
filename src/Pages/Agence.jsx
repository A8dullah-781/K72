import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef, useState, useEffect } from "react";
import { TbHeartFilled } from "react-icons/tb";
import { Link } from "react-router-dom";

const Agence = () => {
  useEffect(() => {
    imageArray.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  gsap.registerPlugin(ScrollTrigger);
  const imgdivref = useRef(null);
  const imgref = useRef(null);
  const imageArray = [
    "https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7",
    "https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64",
    "https://k72.ca/images/teamMembers/Lawrence_480x640.jpg?w=480&h=640&fit=crop&s=0a878205586092164001a9afe0ef4007",
    "https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3",
    "https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991",
    "https://k72.ca/images/teamMembers/MyleneS_480x640.jpg?w=480&h=640&fit=crop&s=55944189ac2aa83e83e2ef8125e4809e",
    "https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac",
    "https://k72.ca/images/teamMembers/Claire_480x640.jpg?w=480&h=640&fit=crop&s=2a5f6181f85b2d13f7fb30c5555835aa",
    "https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2",
    "https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6",
    "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a",
    "https://k72.ca/images/teamMembers/MAXIME_480X640_2.jpg?w=480&h=640&fit=crop&s=fa729ef392c1761aa156d9aea9ab41e3",
    "https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847",
    "https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6",
  ];

  let lastIndex = -1;

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(max-width: 499px)", () => {
      gsap.to(imgdivref.current, {
        scrollTrigger: {
          trigger: imgdivref.current,
          start: "top 23%",
          end: "top -38%",
          scrub: true,
          pin: true,
          pinType: "transform",
          pinSpacing: true,
          pinReparent: true,
          anticipatePin: 1,
          invalidateOnRefresh: 1,
          onUpdate: (e) => {
            let imageIndex = Math.floor(e.progress * imageArray.length);
            if (imageIndex >= imageArray.length) {
              imageIndex = imageArray.length - 1;
            }
            imgref.current.src = imageArray[imageIndex];
          },
        },
      });
    });
  });

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 500px) and (max-width: 600px)", () => {
      gsap.to(imgdivref.current, {
        scrollTrigger: {
          trigger: imgdivref.current,
          start: "top 23%",
          end: "top -42%",
          scrub: true,
          pin: true,
          pinType: "transform",
          pinSpacing: true,
          pinReparent: true,
          anticipatePin: 1,
          invalidateOnRefresh: 1,
          onUpdate: (e) => {
            let imageIndex = Math.floor(e.progress * imageArray.length);
            if (imageIndex >= imageArray.length) {
              imageIndex = imageArray.length - 1;
            }
            imgref.current.src = imageArray[imageIndex];
          },
        },
      });
    });
  });

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 601px) and (max-width: 900px)", () => {
      gsap.to(imgdivref.current, {
        scrollTrigger: {
          trigger: imgdivref.current,
          start: "top 23%",
          end: "top -60%",
          scrub: true,
          pin: true,
          pinType: "transform",
          pinSpacing: true,
          pinReparent: true,
          anticipatePin: 1,
          invalidateOnRefresh: 1,
          onUpdate: (e) => {
            let imageIndex = Math.floor(e.progress * imageArray.length);
            if (imageIndex >= imageArray.length) {
              imageIndex = imageArray.length - 1;
            }
            imgref.current.src = imageArray[imageIndex];
          },
        },
      });
    });
  });

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (max-width: 1000px)", () => {
      gsap.to(imgdivref.current, {
        scrollTrigger: {
          trigger: imgdivref.current,
          start: "top 23%",
          end: "top -45%",
          scrub: true,
          pin: true,
          pinType: "transform",
          pinSpacing: true,
          pinReparent: true,
          anticipatePin: 1,
          invalidateOnRefresh: 1,
          onUpdate: (e) => {
            let imageIndex = Math.floor(e.progress * imageArray.length);
            if (imageIndex >= imageArray.length) {
              imageIndex = imageArray.length - 1;
            }
            imgref.current.src = imageArray[imageIndex];
          },
        },
      });
    });
  });

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1001px) and (max-width: 1200px)", () => {
      gsap.to(imgdivref.current, {
        scrollTrigger: {
          trigger: imgdivref.current,
          start: "top 23%",
          end: "top -80%",
          scrub: true,
          pin: true,
          pinType: "transform",
          pinSpacing: true,
          pinReparent: true,
          anticipatePin: 1,
          invalidateOnRefresh: 1,
          onUpdate: (e) => {
            let imageIndex = Math.floor(e.progress * imageArray.length);
            if (imageIndex >= imageArray.length) {
              imageIndex = imageArray.length - 1;
            }
            imgref.current.src = imageArray[imageIndex];
          },
        },
      });
    });
  });

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1201px) and (max-width: 1400px)", () => {
      gsap.to(imgdivref.current, {
        scrollTrigger: {
          trigger: imgdivref.current,
          start: "top 23%",
          end: "top -120%",
          scrub: true,
          pin: true,
          pinType: "transform",
          pinSpacing: true,
          pinReparent: true,
          anticipatePin: 1,
          invalidateOnRefresh: 1,
          onUpdate: (e) => {
            let imageIndex = Math.floor(e.progress * imageArray.length);
            if (imageIndex >= imageArray.length) {
              imageIndex = imageArray.length - 1;
            }
            imgref.current.src = imageArray[imageIndex];
          },
        },
      });
    });
  });
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1401px)", () => {
      gsap.to(imgdivref.current, {
        scrollTrigger: {
          trigger: imgdivref.current,
          start: "top 23%",
          end: "top -95%",
          scrub: true,
          pin: true,
          pinType: "transform",
          pinSpacing: true,
          pinReparent: true,
          anticipatePin: 1,
          invalidateOnRefresh: 1,
          onUpdate: (e) => {
            let imageIndex = Math.floor(e.progress * imageArray.length);
            if (imageIndex >= imageArray.length) {
              imageIndex = imageArray.length - 1;
            }
            imgref.current.src = imageArray[imageIndex];
          },
        },
      });
    });
  });

 


  return (
    <div className="overflow-hidden">
      <div
        ref={imgdivref}
        className="absolute  xl:h-[20vw] xl:w-[15vw]  md:h-[30vw] md:w-[22vw] h-[37vw] w-[28vw] overflow-hidden rounded-3xl  lg:top-35 left-[15vw] 2xl:left-[25vw] top-0 "
      >
        <img ref={imgref} src="" alt="" />
      </div>
      <div className="section1 text-black py-1">
        <div className="relative font-[font2] ">
          <div className="lg:mt-[55vh] mt-[30vh]">
            <h1 className="text-[20vw] uppercase text-center leading-[18vw]">
              SEVEN7Y TWO
            </h1>
          </div>
          <div className="pl-[50%]">
            <p className="max-[400px]:text-sm text-md sm:text-xl md:text-2xl lg:text-4xl w-[90%] lg:mt-20 ">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              We’re inquisitive and open-minded, and we make sure creativity
              crowds ,5690-=[==out ego from every corner. A brand is a living
              thing, with values, a personality and a story. If we ignore that,
              we can achieve short-term success, but not influence that goes the
              distance. We bring that perspective to every brand story we help
              tell.
            </p>
          </div>
        </div>
      </div>
      <div
      
        className="  text black bg-white flex md:flex-row flex-col gap-10 lg:gap-1 lg:mt-25 mt-15 justify-between items-center lg:px-15 font-[font1] uppercase text-sm  "
      >
        <div className="w-full lg:w-1/3 px-9  lg:px-10">
          Our Work_ Born in curiosity, raised by dedication and fed with a
          steady diet of creativity.
        </div>
        <div className="w-full lg:w-1/3 px-9 text-justify lg:px-10">
          Our Work_ Born in curiosity, raised by dedication and fed with a
          steady diet of creativity. Our Creative_ Simmering in an environment
          where talent can come to a full boil. Encouraged to become the best
          versions of ourselves.
        </div>
        <div className="w-full lg:w-1/3 px-9 text-justify lg:px-10">
          Our Culture_ We’re open to each other. Period. The team works together
          to create a space that makes us proud.
        </div>
      </div>



      
      <div 
      
      
      className="section2  h-full bg-black text-white mt-20">
        <div className="link origin-top cursor-pointer overflow-hidden relative border-y-1  border-[#616161] leading-20 pt-2">
          <div className="flex justify-between px-8">
            <h1 className="font-[font2] text-[3vw] sm:text-[6vw] md:text-[4vw] lg:text-[3vw]  text-center uppercase">
              role
            </h1>
            <h1 className="font-[font2] text-[7vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
              full name
            </h1>
          </div>

          <div className="moveLink flex gap-164 moveA absolute top-0 pt-2 bg-[#D3FD50] text-black">
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="link origin-top cursor-pointer overflow-hidden relative border-y-1  border-[#616161] leading-20 pt-2">
          <div className="flex justify-between px-8">
            <h1 className="font-[font2] text-[3vw] sm:text-[6vw] md:text-[4vw] lg:text-[3vw]  text-center uppercase">
              role
            </h1>
            <h1 className="font-[font2] text-[7vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
              full name
            </h1>
          </div>

          <div className="moveLink flex gap-164 moveB absolute top-0 pt-2 bg-[#D3FD50] text-black">
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="link origin-top cursor-pointer overflow-hidden relative border-y-1  border-[#616161] leading-20 pt-2">
          <div className="flex justify-between px-8">
            <h1 className="font-[font2] text-[3vw] sm:text-[6vw] md:text-[4vw] lg:text-[3vw]  text-center uppercase">
              role
            </h1>
            <h1 className="font-[font2] text-[7vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
              full name
            </h1>
          </div>

          <div className="moveLink flex gap-164 moveA absolute top-0 pt-2 bg-[#D3FD50] text-black">
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="link origin-top cursor-pointer overflow-hidden relative border-y-1  border-[#616161] leading-20 pt-2">
          <div className="flex justify-between px-8">
            <h1 className="font-[font2] text-[3vw] sm:text-[6vw] md:text-[4vw] lg:text-[3vw]  text-center uppercase">
              role
            </h1>
            <h1 className="font-[font2] text-[7vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
              full name
            </h1>
          </div>

          <div className="moveLink flex gap-164 moveB absolute top-0 pt-2 bg-[#D3FD50] text-black">
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="link origin-top cursor-pointer overflow-hidden relative border-y-1  border-[#616161] leading-20 pt-2">
          <div className="flex justify-between px-8">
            <h1 className="font-[font2] text-[3vw] sm:text-[6vw] md:text-[4vw] lg:text-[3vw]  text-center uppercase">
              role
            </h1>
            <h1 className="font-[font2] text-[7vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
              full name
            </h1>
          </div>

          <div className="moveLink flex gap-164 moveA absolute top-0 pt-2 bg-[#D3FD50] text-black">
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
            <div className="items-center flex">
              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />

              <h2 className="whitespace-nowrap font-[font2] text-[6vw] uppercase">
                role & full name
              </h2>
              <img
                className="w-40 h-18 rounded-full mx-3 object-contain"
                src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                alt=""
              />
            </div>
          </div>
        </div>

<div className="h-[15vh] w-full bg-black"></div>

      </div>

      <div
      className="h-[30vh] sm:h-[50vh] z-50 flex-col justify-between flex bg-black">

        <div className="flex justify-between font-[font2] sm:px-10 px-3 py-5 ">

          <div className="flex gap-2 ">
            <div className='text-[5vw] lg:text[2vw] hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase border-2 border-white rounded-full text-white  sm:px-4 px-2 py-'>FB</div>
            <div className='text-[5vw] lg:text[2vw] hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase border-2 border-white rounded-full text-white  sm:px-4 px-2 py-'>IG</div>
            <div className='text-[5vw] lg:text[2vw] hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase border-2 border-white rounded-full text-white  sm:px-4 px-2 py-'>IL</div>
            <div className='text-[5vw] lg:text[2vw] hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase border-2 border-white rounded-full text-white  sm:px-4 px-2 py-'>BE</div>
          </div>
<Link to='/contact'>

                <div className='text-[5vw] flex flex-row justify-center items-center gap-2 lg:text[2vw] hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase border-2 border-white rounded-full text-white  px-4 py-'><div>Contact</div> <TbHeartFilled /></div>
            </Link>

        </div>
        <div  className="flex font-[font2] text-[2vw] text-white justify-center pb-14">
          <div className=' hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase  rounded-full  lg:px-6 px-2 py-'>privacy policy</div>
          <div className=' hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase  rounded-full  lg:px-6 px-2 py-'>privacy notice</div>
          <div className=' hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase  rounded-full  lg:px-6 px-2 py-'>ethics report</div>
          <div className=' hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase  rounded-full  lg:px-6 px-2 py-'>consent choices</div>
        </div>
      </div>
    </div>
  );
};

export default Agence;
 