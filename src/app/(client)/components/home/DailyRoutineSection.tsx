import Image from "next/image";
import React from "react";

import CardProduct from "@/app/(client)/components/shared-component/CardProduct";
import best_seller_1 from "@/app/(client)/assets/home/best_seller_1.png";
import best_seller_2 from "@/app/(client)/assets/home/best_seller_2.png";
import best_seller_3 from "@/app/(client)/assets/home/best_seller_3.png";
import routine_image from "@/app/(client)/assets/home/routine_image.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
type Props = {};

const DailyRoutineSection = (props: Props) => {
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
  ];

  return (
    <section className="  mx-auto px-4  py-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[5%] items-center ">
        {/* Left Content */}
        <div className="space-y-6 col-span-2">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Build a daily routine for you and your home
          </h1>
          <p className="text-gray-600 text-lg">
            Explore our most-loved personal care and home products to create a
            routine that nurtures both you and your space.
          </p>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-3/4 lg:w-full mx-auto"
          >
            <CarouselContent className=" ">
              {products.map((product) => (
                <CarouselItem key={product.id} className="pl-4 md:basis-1/3">
                  <CardProduct
                    key={product.id}
                    product={product}
                    cardClassName="bg-[#dbdbdb] text-gray-900  hover:shadow-lg hover:bg-[#3d4e3b] hover:text-white transition-all duration-300"
                    contentClassName=""
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className=" lg:hidden border-2 border-[#9cee69]  hover:bg-[#9cee69]   " />
            <CarouselNext className="    lg:hidden border-2  border-[#9cee69]    hover:bg-[#9cee69] " />
          </Carousel>
          {/* <div className="grid  grid-cols-3 gap-4  ">
            {products.map((product) => (
             
          </div>
            ))} */}
        </div>

        {/* Right Image */}
        <div className="relative hidden    w-full h-full   rounded-2xl lg:flex justify-end items-center overflow-hidden col-span-2 lg:col-span-1 ">
          <Image
            src={routine_image}
            alt="Daily routine lifestyle"
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
};

export default DailyRoutineSection;
