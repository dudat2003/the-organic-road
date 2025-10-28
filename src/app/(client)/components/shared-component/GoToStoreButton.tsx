import { Leaf } from "lucide-react";
import Link from "next/link";
import React from "react";

type Props = {};

const GoToStoreButton = (props: Props) => {
  return (
    <Link
      href={"/shop"}
      className=" group z-40 rounded-full border-2 text-center border-[#9cee69]  overflow-hidden  px-3 py-2 relative"
    >
      <p className="text-[#9cee69] group-hover:text-[#2f823e] text-xl transition-colors duration-300 ">
        Go to store
      </p>
      <Leaf
        fill="#2f823e"
        stroke="none"
        className="absolute left-0 -translate-x-full group-hover:-translate-x-0 -rotate-45 group-hover:rotate-12 top-1/3 -translate-y-1/2  z-50 transition-all duration-500 "
      />
      <div className="  absolute h-20 -left-[100%] -top-1/2 -z-10  w-[300%]   scale-0 -rotate-45 group-hover:rotate-0 rounded-[50%] group-hover:scale-100 bg-[#9cee69] transition-all duration-300 origin-left" />
    </Link>
  );
};

export default GoToStoreButton;
