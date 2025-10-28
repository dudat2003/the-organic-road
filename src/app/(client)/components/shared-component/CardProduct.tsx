import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils"; // utility từ shadcn

type CardProductProps = {
  product: {
    id: number;
    name: string;
    price: string;
    rating: number;
    image: { src: string };
  };
  className?: string; // thêm className prop
  cardClassName?: string; // custom cho Card
  imageClassName?: string; // custom cho Image container
  contentClassName?: string; // custom cho content
  buttonClassName?: string; // custom cho Button
};

const CardProduct = ({
  product,
  className,
  cardClassName,
  imageClassName,
  contentClassName,
  buttonClassName,
}: CardProductProps) => {
  return (
    <Card
      className={cn("bg-[#1A1E1A] border-none p-4 text-white", cardClassName)}
    >
      <CardContent className={cn("p-0 ", className)}>
        <div className={cn("relative aspect-square", imageClassName)}>
          <Image
            width={300}
            height={300}
            src={product.image.src}
            alt={product.name}
            className="object-cover w-full h-full rounded-lg"
          />
        </div>
        <div className={cn("mt-4 space-y-2  font-medium", contentClassName)}>
          <h3 className="  text-lg">{product.name}</h3>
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
          <p className="">{product.price}</p>
          <Button
            className={cn(
              "w-full bg-[#90C290] hover:bg-[#7DAF7D] text-black rounded-full",
              buttonClassName
            )}
          >
            Add to cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CardProduct;
