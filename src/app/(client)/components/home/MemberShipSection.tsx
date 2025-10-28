import React from "react";
import best_seller_1 from "@/app/(client)/assets/home/best_seller_1.png";
import best_seller_2 from "@/app/(client)/assets/home/best_seller_2.png";
import best_seller_3 from "@/app/(client)/assets/home/best_seller_3.png";
import best_seller_4 from "@/app/(client)/assets/home/best_seller_4.png";
import best_seller_5 from "@/app/(client)/assets/home/best_seller_5.png";
import best_seller_6 from "@/app/(client)/assets/home/best_seller_6.png";
import home_bg_membership from "@/app/(client)/assets/home/home_bg_membership.png";
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";

import GoToStoreButton from "@/app/(client)/components/shared-component/GoToStoreButton";
import Link from "next/link";
import { Leaf } from "lucide-react";
type Props = {};

const MembershipSection = (props: Props) => {
  const gallery = [
    best_seller_1,
    best_seller_2,
    best_seller_3,
    best_seller_4,
    best_seller_5,
    best_seller_6,
  ];

  return (
    <section
      style={{
        backgroundImage: `url(${home_bg_membership.src})`,
      }}
      className="p-[1%] w-full h-full bg-cover bg-center"
    >
      <div className={`  p-8 lg:p-16 rounded-lg`}>
        {/* Main container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
          {/* Left  image grid */}
          <ScrollArea
            type="hover"
            scrollHideDelay={10}
            className="p-3 relative"
          >
            <div className="grid grid-cols-2 gap-4 max-h-[90vh]">
              {[0, 1].map((colIndex) => (
                <div
                  key={colIndex}
                  className={`flex flex-col gap-4 ${
                    colIndex === 0 ? "pt-[50%]" : ""
                  }`}
                >
                  {[0, 1, 2].map((rowIndex) => {
                    const imageIndex = colIndex * 3 + rowIndex;
                    return (
                      <Image
                        key={imageIndex}
                        src={gallery[imageIndex].src}
                        alt="Organic product"
                        width={361}
                        height={366}
                        className="object-cover rounded-lg"
                      />
                    );
                  })}
                </div>
              ))}
            </div>
            {/* <div className="w-full hidden blur-md md:flex h-1/5 left-0 bottom-0 absolute bg-gradient-to-t from-[#b5c3a8] to-transparent" /> */}
          </ScrollArea>
          {/* Right content */}
          <div className="flex flex-col justify-center gap-6 ">
            <span className="text-[#2f823e] text-2xl font-medium drop-shadow">
              Organic products store
            </span>
            <h1 className="text-[#393d3a] text-4xl lg:text-5xl font-bold">
              JOIN BETTER TOGETHER FOR JUST $49/YEAR
            </h1>
            <p className="text-gray-400 text-sm lg:text-base">
              At GreenHarvest, we bring nature's finest organic products to your
              daily life. Working with trusted local farmers, we deliver
              premium, chemical-free goods that support both your wellbeing and
              our planet's health. Quality, sustainability, and transparency are
              at the heart of everything we do.
            </p>

            <Link
              href={"/shop"}
              className=" group z-40 rounded-full border-2 text-center border-[#2f823e]  overflow-hidden  px-3 py-2 relative"
            >
              <p className="text-[#2f823e] font-medium  text-xl transition-colors duration-300 ">
                Learn More
              </p>
              <Leaf
                fill="#2f823e"
                stroke="none"
                className="absolute left-0 -translate-x-full group-hover:-translate-x-0 -rotate-45 group-hover:rotate-12 top-1/3 -translate-y-1/2  z-50 transition-all duration-500 "
              />
              <div className="  absolute h-20 -left-[100%] -top-1/2 -z-10  w-[300%]   scale-0 -rotate-45 group-hover:rotate-0 rounded-[50%] group-hover:scale-100 bg-[#9cee69] transition-all duration-300 origin-left" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;
