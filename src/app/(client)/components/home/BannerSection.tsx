/* eslint-disable react/no-unescaped-entities */

import bg_home_banner from "@/app/(client)/assets/home/home_bg_banner.png";
import home_badge from "@/app/(client)/assets/home/home_badge.png";
import { Roboto_Serif } from "next/font/google";
import Image from "next/image";
type Props = {};
const robotoSerif = Roboto_Serif({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "700", "900"],
});
const BannerSection = (props: Props) => {
  return (
    <section
      id="banner"
      className="relative h-screen  flex items-center justify-center  "
    >
      <Image
        src={bg_home_banner}
        alt=""
        className="absolute -z-10 h-full object-cover"
      />
      <div className="w-[90%]  md:w-[80%]  text-white  font-extrabold ">
        <div className="">
          <p className=" text-4xl md:text-7xl leading-relaxed">
            <span className="italic  font-bold">WELCOME</span>{" "}
            <span className="ml-2  ">TO</span>
          </p>
          <p className="font-extrabold text-5xl md:text-8xl ">
            <span className="">THE</span>{" "}
            <span
              className={`${robotoSerif.className}  text-[#8cd75e]   relative  `}
            >
              ORGANIC
              <Image
                src={home_badge}
                alt=""
                width={100}
                className="absolute right-0 -top-1/2 -translate-y-1/2 md:translate-y-0 "
              />
            </span>
          </p>
          <br />
          <p className="text-5xl md:text-8xl"> ROAD</p> <br />
        </div>
        <div className="tracking-wide flex    z-10  font-light  md:w-[55%] border-l-2 pl-4">
          At GreenHarvest, we bring nature's finest organic products to your
          daily life. Working with trusted local farmers, we deliver premium,
          chemical-free goods that support both your wellbeing and our planet's
          health. Quality, sustainability, and transparency are at the heart of
          everything we do
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
