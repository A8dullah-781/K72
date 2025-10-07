import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useContext, useEffect, useRef, useState } from "react";
import { NavbarContext } from "../../Context/NavContext";
import { RxCross1 } from "react-icons/rx";
import { Link } from "react-router-dom";

const FullScreenNav = () => {
  const fullNavLinksRef = useRef(null);
  const fullScreenRef = useRef(null);

  const { navOpen, setNavOpen } = useContext(NavbarContext);

  function gsapAnimation() {
    const tl = gsap.timeline();
    tl.to(".fullscreennav", {
      display: "block",
    });
    tl.to(".stairing", {
      delay: 0.2,
      height: "100%",
      stagger: {
        amount: -0.3,
      },
    });
    tl.to(".link", {
      opacity: 1,
      rotateX: 0,
      stagger: {
        amount: 0.3,
      },
    });
    tl.to(".navlink", {
      opacity: 1,
    });
  }
  function gsapAnimationReverse() {
    const tl = gsap.timeline();
    tl.to(".link", {
      opacity: 0,
      rotateX: 90,
      stagger: {
        amount: 0.1,
      },
    });
    tl.to(".stairing", {
      height: 0,
      stagger: {
        amount: 0.1,
      },
    });
    tl.to(".navlink", {
      opacity: 0,
    });
    tl.to(".fullscreennav", {
      display: "none",
    });
  }

  useGSAP(
    function () {
      if (navOpen) {
        gsapAnimation();
      } else {
        gsapAnimationReverse();
      }
    },
    [navOpen]
  );

  return (
    <div
      ref={fullScreenRef}
      id="fullscreennav"
      className="fullscreennav hidden text-white overflow-hidden h-screen w-full z-50 absolute"
    >
      <div className="h-screen w-full fixed">
        <div className="h-full w-full flex">
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={fullNavLinksRef} className="relative">
        <div className="navlink flex w-full justify-between lg:p-5 p-2 items-start">
          <div className="">
            <div className="lg:w-36 mt-2 md:mt-0 w-24">
              <svg
                className=" w-full"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 103 44"
              >
                <path
                  fill="white"
                  fillRule="evenodd"
                  d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                ></path>
              </svg>
            </div>
          </div>
          <div
            onClick={() => {
              setNavOpen(false);
            }}
            className=" sm:text-[10vw] md:text-[8vw] lg:text-[6vw] lg:-mt-3 text-[12vw] mt- relative cursor-pointer"
          >
            <RxCross1 className="hover:text-[#D3FD50]" />
          </div>
        </div>
        <div className=" py-20 sm:py-15 ">
          <Link
            onClick={() => {
              setNavOpen(false);
            }}
            to="/projects"
          >
            <div className="link origin-top  cursor-pointer overflow-hidden relative border-y-1  border-[#616161] leading-20 pt-2">
              <h1 className="font-[font2] text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
                WORK
              </h1>

              <div className=" moveLink flex gap-80 moveX  absolute   top-0  pt-2 bg-[#D3FD50] text-black">
                <div className="items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEE EVERYTHING
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEE EVERYTHING
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                    alt=""
                  />
                </div>
                <div className="  items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEE EVERYTHING
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEE EVERYTHING
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </Link>
          <Link
            onClick={() => {
              setNavOpen(false);
            }}
            to="/agency"
          >
            <div className="link origin-top cursor-pointer overflow-hidden relative border-y-1  border-[#616161] leading-20 pt-2">
              <h1 className="font-[font2] text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
                AGENCY
              </h1>

              <div className=" moveLink flex gap-80 moveX  absolute   top-0  pt-2 bg-[#D3FD50] text-black">
                <div className="items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    KNOW US
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    KNOW US
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                    alt=""
                  />
                </div>
                <div className="  items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    KNOW US
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    KNOW US
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                    alt=""
                  />
                </div>
                <div className="  items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    KNOW US
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    KNOW US
                  </h2>
                  <img
                    className="w-40 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </Link>
          <Link
            onClick={() => {
              setNavOpen(false);
            }}
            to={"/contact"}
          >
            <div className="link origin-top cursor-pointer overflow-hidden relative border-y-1  border-[#616161] leading-20 pt-2">
              <h1 className="font-[font2] text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
                CONTACT
              </h1>

              <div className=" moveLink flex moveX3  absolute   top-0  pt-2 bg-[#D3FD50] text-black">
                <div className="items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEND US A FAX 🖤&nbsp;&nbsp;
                  </h2>

                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEND US A FAX 🖤 &nbsp;&nbsp;
                  </h2>
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEND US A FAX 🖤 &nbsp;&nbsp;
                  </h2>
                </div>
                <div className="  items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEND US A FAX 🖤&nbsp;&nbsp;
                  </h2>

                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEND US A FAX🖤&nbsp;&nbsp;
                  </h2>
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    SEND US A FAX🖤&nbsp;&nbsp;
                  </h2>
                </div>
              </div>
            </div>
          </Link>

          <Link
            onClick={() => {
              setNavOpen(false);
            }}
            to={"/"}
          >
            <div className="link origin-top cursor-pointer overflow-hidden relative border-y-1  border-[#616161] leading-20 pt-2">
              <h1 className="font-[font2] text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
                Home
              </h1>

              <div className=" moveLink flex gap-60  moveX2  absolute   top-0  pt-2 bg-[#D3FD50] text-black">
                <div className="items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    YOUR THOUGHTS ?
                  </h2>
                  <img
                    className=" W-50 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=1280&h=960&s=0710934494c383dae85863a13e713d46"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    YOUR THOUGHTS ?
                  </h2>
                  <img
                    className="w-50 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=1280&h=960&s=0710934494c383dae85863a13e713d46"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    YOUR THOUGHTS ?
                  </h2>
                  <img
                    className="w-50 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=1280&h=960&s=0710934494c383dae85863a13e713d46"
                    alt=""
                  />
                </div>
                <div className="ml-30  items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    YOUR THOUGHTS ?
                  </h2>
                  <img
                    className="w-50 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=1280&h=960&s=0710934494c383dae85863a13e713d46"
                    alt=""
                  />
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    READ ARTICLES
                  </h2>
                  <img
                    className="w-50 rounded-full h-18 object-contain mx-3"
                    src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=1280&h=960&s=0710934494c383dae85863a13e713d46"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
