import React from "react";
import Video from "../Components/Home/Video";
import { div } from "motion/react-client";

const Contact = () => {
  return (
    <div className="h-screen w-screen  pt-[12vh] lg:pt-[4vh] overflow-hidden   flex flex-col gap-10 lg:gap-15 text-white bg-black">
    
     <div className="leading-28">
      <div className="font-[font2] text-[5vw]  lg:text-[4vw]  uppercase   text-center">
     Ready to talk about your
      </div>
      <div className="font-[font2] text-[13vw] xl:text-[10vw] uppercase   text-center">
     somthing?
      </div>
    </div>

    <div className="-mt-8">
      <form
  action="https://formsubmit.co/hmabdullahfarooq781@gmail.com"
  method="POST"
>
  <div className="px-10 md:px-20  pb-20">
    <p className="text-lg md:text-[4vw] xl:text-[3vw] md:font-light leading-relaxed">
      Hi! My name is{" "}
      <input
        type="text"
        name="name"
        placeholder="Enter your name*"
        required
        className="block text-sm py-2 placeholder:text-sm mb-2 border-b w-full md:inline-block md:w-[20vw] md:text-center border-white bg-transparent focus:outline-none"
      />{" "}
      and I'm looking for a partner to help me with{" "}
      <input
        type="text"
        name="goal"
        placeholder="Your goal type here*"
        required
        className="block text-sm py-2 placeholder:text-sm mb-2 border-b w-full md:inline-block md:w-[20vw] md:text-center border-white bg-transparent focus:outline-none"
      />{" "}
      You can reach me at{" "}
      <input
        type="email"
        name="email"
        placeholder="name@example.com"
        required
        className="block text-sm py-2 placeholder:text-sm mb-2 border-b w-full md:inline-block md:w-[20vw] md:text-center border-white bg-transparent focus:outline-none"
      />{" "}
      to start a conversation. Optionally, I'm sharing more:&nbsp;&nbsp;
      <input
        type="text"
        name="details"
        placeholder="More details type here*"
        className="block text-sm py-2 placeholder:text-sm mb-2 border-b w-full md:inline-block md:w-[20vw] md:text-center border-white bg-transparent focus:outline-none"
      />
    </p>



    {/* Hidden Inputs (optional) */}
    <input type="hidden" name="_captcha" value="false" />
    <input
      type="hidden"
      name="_next"
      value="https://yourwebsite.com/thankyou"
    />

     


   <button 
 type="submit"
 className="link origin-top w-full mt-[2vh] lg:mt-[6vh]  cursor-pointer overflow-hidden relative leading-20 pt-2">
              <h1 className="font-[font2] text-[8vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]  text-center uppercase">
            submit
              </h1>

              <div className=" moveLink flex gap-  moveX2  absolute   top-0  pt-2 bg-[#d2fd50c7] text-black">
                
                
                <div className="items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    Time to drop🖤
                  </h2>
               
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    Time to drop🖤
                  </h2>
                 
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    Time to drop🖤
                  </h2>
                
                </div>                
                <div className="  items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    Time to drop🖤
                  </h2>
                
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    Time to drop🖤
                  </h2>
                 
                </div>
                <div className="  items-center flex">
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    Time to drop🖤
                  </h2>
                
                  <h2 className="whitespace-nowrap font-[font2] text-[6vw]  text-center uppercase">
                    Time to drop🖤
                  </h2>
                 
                </div>
              </div>
 </button>
  </div>

 


</form>
    </div>

   </div>
  );
};

export default Contact;
