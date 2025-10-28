/* eslint-disable react/no-unescaped-entities */
import React from "react";
import best_seller_1 from "@/app/(client)/assets/home/best_seller_1.png";
import best_seller_2 from "@/app/(client)/assets/home/best_seller_2.png";
import best_seller_3 from "@/app/(client)/assets/home/best_seller_3.png";
import best_seller_4 from "@/app/(client)/assets/home/best_seller_4.png";
import best_seller_5 from "@/app/(client)/assets/home/best_seller_5.png";
import best_seller_6 from "@/app/(client)/assets/home/best_seller_6.png";
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import GoToStoreButton from "@/app/(client)/components/shared-component/GoToStoreButton";
import CardProduct from "./../shared-component/CardProduct";
type Props = {};

const BestSellerSection = (props: Props) => {
  const gallery = [
    best_seller_1,
    best_seller_2,
    best_seller_3,
    best_seller_4,
    best_seller_5,
    best_seller_6,
  ];
  const products = [
    {
      id: 1,
      name: "Hand soap 1",
      price: "$29.99",
      rating: 4,
      image: best_seller_1,
    },
    {
      id: 2,
      name: "Hand soap",
      price: "$29.99",
      rating: 5,
      image: best_seller_2,
    },
    {
      id: 3,
      name: "Hand soap",
      price: "$29.99",
      rating: 5,
      image: best_seller_3,
    },
    {
      id: 4,
      name: "Hand soap",
      price: "$29.99",
      rating: 5,
      image: best_seller_4,
    },
    {
      id: 5,
      name: "Hand soap",
      price: "$29.99",
      rating: 5,
      image: best_seller_5,
    },
    {
      id: 6,
      name: "Hand soap",
      price: "$29.99",
      rating: 5,
      image: best_seller_6,
    },
    {
      id: 7,
      name: "Hand soap",
      price: "$29.99",
      rating: 5,
      image: best_seller_1,
    },
    {
      id: 8,
      name: "Hand soap",
      price: "$29.99",
      rating: 5,
      image: best_seller_2,
    },
    // ... thêm các sản phẩm khác
  ];

  return (
    <section className="p-[1%]">
      <div className="bg-[#393d3a]  p-8 lg:p-16 rounded-lg">
        {/* Main container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
          {/* Left content */}
          <div className="flex flex-col justify-center gap-6 ">
            <span className="text-[#9cee69] text-xl font-medium">
              Organic products store
            </span>
            <h1 className="text-white text-4xl lg:text-5xl font-bold">
              Products are safe for health and friendly to the environment
            </h1>
            <p className="text-gray-400 text-sm lg:text-base">
              A GreenHarvest, we bring nature's finest organic products to your
              daily life. Working with trusted local farmers, we deliver premium
              chemical-free goods that support both people's health and the
              Earth. Quality, sustainability, and transparency are at the heart
              of everything we do.
            </p>

            <GoToStoreButton />
          </div>

          {/* Right image grid */}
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
            <div className="w-full h-1/5 left-0 bottom-0 absolute bg-gradient-to-t from-[#393d3a] to-transparent" />
          </ScrollArea>
        </div>

        {/* Bottom content */}
        <div className="  py-16  ">
          <div className="container mx-auto">
            <div className="md:flex justify-between items-center mb-8">
              <h2 className="text-[#9cee69] text-3xl md:text-5xl font-bold leading-loose">
                Best Sellers
              </h2>
              <p className="text-gray-300 max-w-md">
                Discover the essentials that our members can't get enough
                of-crafted with care for you and the planet.
              </p>
            </div>

            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-[90%] md:w-full mx-auto"
            >
              <CarouselContent className="">
                {products.map((product) => (
                  <CarouselItem
                    key={product.id}
                    className="   md:w-full md:basis-1/2 lg:basis-1/4"
                  >
                    <CardProduct product={product} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="  border-2 border-[#9cee69]  hover:bg-[#9cee69]   " />
              <CarouselNext className="    border-2  border-[#9cee69]    hover:bg-[#9cee69] " />
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestSellerSection;
