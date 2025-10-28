import CardProduct from "@/app/(client)/components/shared-component/CardProduct";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import refill_full_vw_image from "@/app/(client)/assets/home/refill_full_vw_image.png";
import best_seller_1 from "@/app/(client)/assets/home/best_seller_1.png";
import best_seller_2 from "@/app/(client)/assets/home/best_seller_2.png";
import best_seller_3 from "@/app/(client)/assets/home/best_seller_3.png";
import best_seller_4 from "@/app/(client)/assets/home/best_seller_4.png";
import best_seller_5 from "@/app/(client)/assets/home/best_seller_5.png";
import best_seller_6 from "@/app/(client)/assets/home/best_seller_6.png";
import React from "react";
import Image from "next/image";

type Props = {};

const RefillProductSection = (props: Props) => {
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
  ];
  return (
    <section className="p-[1%]  ">
      <div className="w-full ">
        <Image
          src={refill_full_vw_image}
          alt="refill_full_vw_image"
          layout="responsive "
          width={1920}
          height={1080}
          className="rounded-lg rounded-b-none"
        />
      </div>
      <div className="bg-[#393d3a]  p-8 lg:p-16 rounded-lg rounded-t-none">
        {/* Main container */}

        <div className="   p-8">
          <div className="container mx-auto">
            <div className="md:flex justify-between items-center mb-8">
              <h2 className="text-[#9cee69] text-5xl font-bold">
                Smart refills for a greener tomorrow
              </h2>
              <p className="text-gray-300 max-w-md">
                Keep your favorite products stocked while reducing plastic
                waste.Our refill system makes eco-conscious living effortless.
              </p>
            </div>

            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-[90%] md:w-full mx-auto"
            >
              <CarouselContent className="-ml-4">
                {products.map((product) => (
                  <CarouselItem
                    key={product.id}
                    className="pl-4 md:basis-1/2 lg:basis-1/4"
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

export default RefillProductSection;
