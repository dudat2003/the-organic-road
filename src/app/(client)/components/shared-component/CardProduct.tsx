import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";
import React from "react";

type Props = {
  product: {
    id: number;
    name: string;
    price: string;
    rating: number;
    image: { src: string };
  };
};

const CardProduct = ({ product }: Props) => {
  return (
    <Card className="bg-[#1A1E1A] border-none p-4">
      <CardContent className="p-0">
        <div className="relative aspect-square">
          <Image
            width={300}
            height={300}
            src={product.image.src}
            alt={product.name}
            className="object-cover w-full h-full rounded-lg"
          />
        </div>
        <div className="mt-4 space-y-2">
          <h3 className="text-white text-lg">{product.name}</h3>
          <div className="flex items-center gap-2">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < product.rating
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-400"
                  }`}
                />
              ))}
          </div>
          <p className="text-white">{product.price}</p>
          <Button className="w-full bg-[#90C290] hover:bg-[#7DAF7D] text-black">
            Add to cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CardProduct;
