// @flow strict
import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import GlowCard from "../../helper/glow-card";

function AboutSection() {
  return (
    <>
    <div className=" top-10 mb-16">
        <div className="w-[80px] h-[80px] bg-violet-100 rounded-full absolute -top-3 left-0 translate-x-1/2 filter blur-3xl  opacity-30"></div>
        <div className="flex items-center justify-start relative">
          <span className="bg-[#1a1443] absolute left-0  w-fit text-white px-5 py-3 text-xl rounded-md">
            ABOUT
          </span>
          <span className="w-full h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>
    <GlowCard
      identifier="about"
      className="relative p-16 bg-gradient-to-br from-[#0a081a] via-[#120b2b] to-[#1a103d] rounded-2xl shadow-[0_0_25px_rgba(236,72,153,0.15)] overflow-hidden"
    >
      {/* Decorative blurred background glow */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-pink-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/20 blur-3xl rounded-full"></div>

      {/* Content Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-2 lg:gap-4 px-6 lg:px-16 items-center">
        {/* Text Section */}
        <div className="order-2 lg:order-1 backdrop-blur-md bg-transparent p-6 rounded-xl transition-all duration-500 lg:col-span-2">
          <h3 className="font-semibold mb-2 text-pink-500 text-lg uppercase tracking-wider">
            Who I Am
          </h3>
          <p className="text-gray-200 text-sm lg:text-base leading-relaxed">
            {personalData.description}
          </p>
        </div>

        {/* Image Section */}
        <div className="flex justify-end order-1 lg:order-2 lg:col-span-1">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r rounded-full from-pink-500 via-purple-600 to-violet-700 blur opacity-50 group-hover:opacity-100 transition duration-500"></div>
            <Image
              src={personalData.profile}
              width={200}
              height={200}
              alt="Huzaifa Siddiqui"
              className="relative rounded-full transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105 border border-pink-500/20"
            />
          </div>
        </div>
      </div>
    </GlowCard>
    </>
  );
}

export default AboutSection;
