// "use client";
// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import logo from "@/app/(client)/assets/logo.png";
// import { Leaf, Search } from "lucide-react";
// type Props = {};

// const Header = (props: Props) => {
//   const [scrollDirection, setScrollDirection] = useState({
//     UP: true,
//     DOWN: false,
//   });
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   useEffect(() => {
//     let lastScrollTop = 0;
//     window.addEventListener("scroll", () => {
//       const currentScroll =
//         window.pageYOffset || document.documentElement.scrollTop;
//       if (currentScroll > lastScrollTop) {
//         setScrollDirection({ UP: false, DOWN: true });
//       } else {
//         setScrollDirection({ UP: true, DOWN: false });
//       }
//       lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
//     });
//   }, []);
//   return (
//     <>
//       <header
//         className={`fixed  left-1/2 -translate-x-1/2 z-50  md:w-[80%] ${
//           scrollDirection.UP
//             ? "top-[5%]"
//             : "top-0 rounded-tl-none rounded-tr-none  "
//         } transition-all duration-300 py-3 px-5 bg-gradient-to-b from-[#171a17] to-[#0c1a0c] rounded-[45px] shadow flex justify-between`}
//       >
//         <div className="flex   w-[40%] items-center  justify-between    ">
//           <div className="logo flex mx-0 items-center    ">
//             <Image className="" src={logo} alt="" />
//           </div>
//           <ul className="flex justify-around w-[80%]   items-center font-semibold  text-xl text-[#969696]   ">
//             <li className="group">
//               <Link href="/home" className="outline-none">
//                 Home
//               </Link>
//               <div className="h-[2px] bg-slate-700 group-hover:scale-x-125 scale-x-0 transition-all duration-300"></div>
//             </li>
//             <li className="group">
//               <Link href={"/news"} className="outline-none">
//                 News
//               </Link>
//               <div className="h-[2px] bg-slate-700 group-hover:scale-x-125 scale-x-0 transition-all duration-300"></div>
//             </li>
//             <li className="group">
//               <Link href="/shop" className="outline-none">
//                 Shop
//               </Link>
//               <div className="h-[2px] bg-slate-700 group-hover:scale-x-125 scale-x-0 transition-all duration-300"></div>
//             </li>
//             <li className="group">
//               <Link href="/otc" className="outline-none">
//                 OTC
//               </Link>
//               <div className="h-[2px] bg-slate-700 group-hover:scale-x-125 scale-x-0 transition-all duration-300"></div>
//             </li>
//           </ul>
//         </div>
//         <div className="   flex  justify-end items-center gap-6 w-[55%]    ">
//           {/* search */}
//           <div className="relative w-[70%]  h-full  flex  justify-end items-center">
//             <input
//               type="text"
//               placeholder="Search..."
//               className="   rounded-full px-3 bg-[#393d3a] w-full  h-[80%]   text-gray-200 placeholder:text-gray-400  border-2 border-white/10 focus:outline-none    "
//             />
//             <Search
//               size={20}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors duration-300 cursor-pointer"
//             />
//           </div>
//           {/* language */}
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             width="30"
//             height="31"
//             fill="none"
//             viewBox="0 0 30 31"
//           >
//             <path
//               fill="#fff"
//               d="M15 30.5c-2.05 0-3.988-.394-5.813-1.182a15.222 15.222 0 0 1-4.78-3.225 15.222 15.222 0 0 1-3.225-4.78A14.506 14.506 0 0 1 0 15.5c0-2.075.394-4.018 1.182-5.83a15.303 15.303 0 0 1 3.225-4.763 15.189 15.189 0 0 1 4.78-3.225A14.54 14.54 0 0 1 15 .5c2.075 0 4.019.394 5.832 1.182 1.813.788 3.4 1.863 4.761 3.225a15.314 15.314 0 0 1 3.225 4.762c.789 1.813 1.183 3.757 1.182 5.831 0 2.05-.394 3.988-1.182 5.813a15.24 15.24 0 0 1-3.225 4.782 15.246 15.246 0 0 1-4.762 3.225c-1.814.787-3.757 1.18-5.831 1.18Zm0-3.075c.65-.9 1.212-1.838 1.688-2.813.475-.974.862-2.012 1.162-3.112h-5.7c.3 1.1.688 2.137 1.162 3.113A19.043 19.043 0 0 0 15 27.425Zm-3.9-.6a20.688 20.688 0 0 1-1.18-2.57 22.35 22.35 0 0 1-.845-2.755H4.65a12.44 12.44 0 0 0 2.72 3.262 10.803 10.803 0 0 0 3.73 2.063Zm7.8 0c1.4-.45 2.644-1.137 3.732-2.063A12.416 12.416 0 0 0 25.35 21.5h-4.425c-.225.95-.506 1.869-.843 2.757a20.466 20.466 0 0 1-1.182 2.568ZM3.375 18.5h5.1c-.075-.5-.131-.994-.168-1.48a20.587 20.587 0 0 1 0-3.038c.039-.486.095-.98.168-1.482h-5.1a12.225 12.225 0 0 0 0 6Zm8.1 0h7.05a19.078 19.078 0 0 0 .225-3 20.525 20.525 0 0 0-.057-1.518c-.037-.486-.093-.98-.168-1.482h-7.05a20.373 20.373 0 0 0-.225 3 18.7 18.7 0 0 0 .057 1.52c.039.489.095.982.168 1.48Zm10.05 0h5.1c.125-.5.219-.994.282-1.48a12.377 12.377 0 0 0 0-3.038c-.061-.486-.155-.98-.282-1.482h-5.1a19.092 19.092 0 0 1 .225 3 20.147 20.147 0 0 1-.225 3Zm-.6-9h4.425a12.454 12.454 0 0 0-2.718-3.263A10.783 10.783 0 0 0 18.9 4.175c.45.825.844 1.681 1.182 2.57.338.888.619 1.806.843 2.755Zm-8.775 0h5.7a17.72 17.72 0 0 0-1.163-3.112A19.043 19.043 0 0 0 15 3.575a19 19 0 0 0-1.688 2.813A17.755 17.755 0 0 0 12.15 9.5Zm-7.5 0h4.425c.225-.95.507-1.869.845-2.757.338-.888.731-1.744 1.18-2.568-1.4.45-2.644 1.138-3.732 2.063A12.416 12.416 0 0 0 4.65 9.5Z"
//             />
//           </svg>

//           <button className=" group relative rounded-full  w-[20%] p-2   border-2 border-[#9cee69]    active:scale-90 transition-all duration-300 md:text-sm lg:text-md xl:text-2xl font-semibold   overflow-hidden      ">
//             <span className="text-[#9cee69] group-hover:text-[#2f823e] transition-colors duration-300">
//               Sign in
//             </span>
//             <Leaf
//               fill="#2f823e"
//               stroke="none"
//               className="absolute left-0 -translate-x-full group-hover:-translate-x-0 -rotate-45 group-hover:rotate-12 top-1/3 -translate-y-1/2  z-50 transition-all duration-500 "
//             />
//             <div className="  absolute h-[200%] -left-[100%] -top-full -z-50    w-[200%]   scale-0 rounded-[50%] group-hover:scale-100 -rotate-45 group-hover:rotate-0  bg-[#9cee69] transition-all duration-300" />
//           </button>
//         </div>
//       </header>
//     </>
//   );
// };

// export default Header;
"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import logo from "@/app/(client)/assets/logo.png";
import { Leaf, Search, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", path: "/home" },
  { label: "News", path: "/news" },
  { label: "Shop", path: "/shop" },
  { label: "OTC", path: "/otc" },
] as const;

const Header = () => {
  const [scrollDirection, setScrollDirection] = useState({
    UP: true,
    DOWN: false,
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Handle scroll direction
  // Handle scroll direction
  useEffect(() => {
    let lastScrollTop = 0;
    const handleScroll = () => {
      const currentScroll =
        window.pageYOffset || document.documentElement.scrollTop;
      if (currentScroll > lastScrollTop) {
        setScrollDirection({ UP: false, DOWN: true });
      } else {
        setScrollDirection({ UP: true, DOWN: false });
      }
      lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle mobile menu close on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    setIsMounted(true);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle click outside to close menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const header = document.getElementById("main-header");
      if (header && !header.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  if (!isMounted) return null;

  return (
    <header
      id="main-header"
      className={`fixed left-1/2 -translate-x-1/2 z-50 w-full md:w-[95%] lg:w-[80%] 
        ${
          scrollDirection.UP
            ? "md:top-[5%]"
            : "md:top-0 md:rounded-tl-none md:rounded-tr-none"
        }
        transition-all duration-300 py-2 sm:py-3 px-3 sm:px-5 
        bg-gradient-to-b from-[#171a17] to-[#0c1a0c] 
        md:rounded-[45px] shadow-lg backdrop-blur-sm
        border border-white/5`}
    >
      <nav className="flex items-center justify-between">
        {/* Logo   */}
        <div className="flex items-center space-x-2">
          <Link
            href="/home"
            className="outline-none focus:ring-2 focus:ring-[#9cee69] rounded-full"
          >
            <Image
              src={logo}
              alt="Logo"
              className="w-8 sm:w-auto transition-transform duration-300 hover:scale-105"
              priority
            />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden text-gray-400 hover:text-white transition-colors p-2
            focus:outline-none    rounded-lg"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex justify-around items-center font-semibold text-base lg:text-xl text-[#969696] space-x-6">
          {NAV_ITEMS.map(({ label, path }) => (
            <li key={path} className="group">
              <Link
                href={path}
                className="outline-none focus:text-white hover:text-white transition-colors duration-300"
              >
                {label}
                <div className="h-[2px] bg-[#9cee69] group-hover:scale-x-125 scale-x-0 transition-all duration-300" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Search & Actions */}

        <div className=" hidden md:flex justify-end items-center gap-6 w-[55%]    ">
          {/* search */}
          <div className="relative w-[70%]  h-full  flex  justify-end items-center">
            <input
              type="text"
              placeholder="Search..."
              className="   rounded-full   bg-[#393d3a] w-full   px-4 py-2 text-gray-200 placeholder:text-gray-400     outline-none focus:border-[#9cee69] transition-all duration-300 border-2 border-white/10     "
            />
            <Search
              size={20}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors duration-300 cursor-pointer"
            />
          </div>

          {/* Language Selector */}
          <button
            aria-label="Change language"
            className="p-2 hover:bg-white/5 rounded-full transition-colors
              focus:outline-none focus:ring-2 focus:ring-[#9cee69]"
          >
            <svg
              xmlns="http:www.w3.org/2000/svg"
              width="30"
              height="31"
              fill="none"
              viewBox="0 0 30 31"
              className="w-6 h-6 lg:w-7 lg:h-7"
            >
              <path
                fill="#fff"
                d="M15 30.5c-2.05 0-3.988-.394-5.813-1.182a15.222 15.222 0 0 1-4.78-3.225 15.222 15.222 0 0 1-3.225-4.78A14.506 14.506 0 0 1 0 15.5c0-2.075.394-4.018 1.182-5.83a15.303 15.303 0 0 1 3.225-4.763 15.189 15.189 0 0 1 4.78-3.225A14.54 14.54 0 0 1 15 .5c2.075 0 4.019.394 5.832 1.182 1.813.788 3.4 1.863 4.761 3.225a15.314 15.314 0 0 1 3.225 4.762c.789 1.813 1.183 3.757 1.182 5.831 0 2.05-.394 3.988-1.182 5.813a15.24 15.24 0 0 1-3.225 4.782 15.246 15.246 0 0 1-4.762 3.225c-1.814.787-3.757 1.18-5.831 1.18Zm0-3.075c.65-.9 1.212-1.838 1.688-2.813.475-.974.862-2.012 1.162-3.112h-5.7c.3 1.1.688 2.137 1.162 3.113A19.043 19.043 0 0 0 15 27.425Zm-3.9-.6a20.688 20.688 0 0 1-1.18-2.57 22.35 22.35 0 0 1-.845-2.755H4.65a12.44 12.44 0 0 0 2.72 3.262 10.803 10.803 0 0 0 3.73 2.063Zm7.8 0c1.4-.45 2.644-1.137 3.732-2.063A12.416 12.416 0 0 0 25.35 21.5h-4.425c-.225.95-.506 1.869-.843 2.757a20.466 20.466 0 0 1-1.182 2.568ZM3.375 18.5h5.1c-.075-.5-.131-.994-.168-1.48a20.587 20.587 0 0 1 0-3.038c.039-.486.095-.98.168-1.482h-5.1a12.225 12.225 0 0 0 0 6Zm8.1 0h7.05a19.078 19.078 0 0 0 .225-3 20.525 20.525 0 0 0-.057-1.518c-.037-.486-.093-.98-.168-1.482h-7.05a20.373 20.373 0 0 0-.225 3 18.7 18.7 0 0 0 .057 1.52c.039.489.095.982.168 1.48Zm10.05 0h5.1c.125-.5.219-.994.282-1.48a12.377 12.377 0 0 0 0-3.038c-.061-.486-.155-.98-.282-1.482h-5.1a19.092 19.092 0 0 1 .225 3 20.147 20.147 0 0 1-.225 3Zm-.6-9h4.425a12.454 12.454 0 0 0-2.718-3.263A10.783 10.783 0 0 0 18.9 4.175c.45.825.844 1.681 1.182 2.57.338.888.619 1.806.843 2.755Zm-8.775 0h5.7a17.72 17.72 0 0 0-1.163-3.112A19.043 19.043 0 0 0 15 3.575a19 19 0 0 0-1.688 2.813A17.755 17.755 0 0 0 12.15 9.5Zm-7.5 0h4.425c.225-.95.507-1.869.845-2.757.338-.888.731-1.744 1.18-2.568-1.4.45-2.644 1.138-3.732 2.063A12.416 12.416 0 0 0 4.65 9.5Z"
              />
            </svg>
          </button>

          {/* Sign In Button */}
          <button
            className="group relative rounded-full w-1/5 py-2 border-2 border-[#9cee69] 
              text-sm  lg:text-base font-semibold overflow-hidden
              "
          >
            <span className="text-[#9cee69] group-hover:text-[#2f823e] transition-colors duration-300">
              Sign in
            </span>
            <Leaf
              fill="#2f823e"
              stroke="none"
              className="absolute left-0 -translate-x-full group-hover:-translate-x-0 -rotate-45 
                group-hover:rotate-12 top-1/3 -translate-y-1/2 z-50 transition-all duration-500"
            />
            <div
              className="absolute h-[200%] -left-[100%] -top-full -z-50 w-[200%] 
              scale-0 rounded-[50%] group-hover:scale-100 -rotate-45 group-hover:rotate-0 
              bg-[#9cee69] transition-all duration-300"
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden  overflow-hidden transition-all duration-300
          ${isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="space-y-2">
          {NAV_ITEMS.map(({ label, path }) => (
            <li key={path}>
              <Link
                href={path}
                className="block px-4 py-2 text-[#969696] hover:text-white hover:bg-white/5
                  rounded-lg transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-4 px-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="rounded-full px-4 py-2 bg-[#393d3a] w-full text-gray-200 
                placeholder:text-gray-400 border-2 border-white/10 
                focus:outline-none focus:border-[#9cee69] transition-all duration-300"
            />
            <Search
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <button
              aria-label="Change language"
              className="p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <svg
                xmlns="http:www.w3.org/2000/svg"
                width="30"
                height="31"
                fill="none"
                viewBox="0 0 30 31"
                className="w-6 h-6 lg:w-7 lg:h-7"
              >
                <path
                  fill="#fff"
                  d="M15 30.5c-2.05 0-3.988-.394-5.813-1.182a15.222 15.222 0 0 1-4.78-3.225 15.222 15.222 0 0 1-3.225-4.78A14.506 14.506 0 0 1 0 15.5c0-2.075.394-4.018 1.182-5.83a15.303 15.303 0 0 1 3.225-4.763 15.189 15.189 0 0 1 4.78-3.225A14.54 14.54 0 0 1 15 .5c2.075 0 4.019.394 5.832 1.182 1.813.788 3.4 1.863 4.761 3.225a15.314 15.314 0 0 1 3.225 4.762c.789 1.813 1.183 3.757 1.182 5.831 0 2.05-.394 3.988-1.182 5.813a15.24 15.24 0 0 1-3.225 4.782 15.246 15.246 0 0 1-4.762 3.225c-1.814.787-3.757 1.18-5.831 1.18Zm0-3.075c.65-.9 1.212-1.838 1.688-2.813.475-.974.862-2.012 1.162-3.112h-5.7c.3 1.1.688 2.137 1.162 3.113A19.043 19.043 0 0 0 15 27.425Zm-3.9-.6a20.688 20.688 0 0 1-1.18-2.57 22.35 22.35 0 0 1-.845-2.755H4.65a12.44 12.44 0 0 0 2.72 3.262 10.803 10.803 0 0 0 3.73 2.063Zm7.8 0c1.4-.45 2.644-1.137 3.732-2.063A12.416 12.416 0 0 0 25.35 21.5h-4.425c-.225.95-.506 1.869-.843 2.757a20.466 20.466 0 0 1-1.182 2.568ZM3.375 18.5h5.1c-.075-.5-.131-.994-.168-1.48a20.587 20.587 0 0 1 0-3.038c.039-.486.095-.98.168-1.482h-5.1a12.225 12.225 0 0 0 0 6Zm8.1 0h7.05a19.078 19.078 0 0 0 .225-3 20.525 20.525 0 0 0-.057-1.518c-.037-.486-.093-.98-.168-1.482h-7.05a20.373 20.373 0 0 0-.225 3 18.7 18.7 0 0 0 .057 1.52c.039.489.095.982.168 1.48Zm10.05 0h5.1c.125-.5.219-.994.282-1.48a12.377 12.377 0 0 0 0-3.038c-.061-.486-.155-.98-.282-1.482h-5.1a19.092 19.092 0 0 1 .225 3 20.147 20.147 0 0 1-.225 3Zm-.6-9h4.425a12.454 12.454 0 0 0-2.718-3.263A10.783 10.783 0 0 0 18.9 4.175c.45.825.844 1.681 1.182 2.57.338.888.619 1.806.843 2.755Zm-8.775 0h5.7a17.72 17.72 0 0 0-1.163-3.112A19.043 19.043 0 0 0 15 3.575a19 19 0 0 0-1.688 2.813A17.755 17.755 0 0 0 12.15 9.5Zm-7.5 0h4.425c.225-.95.507-1.869.845-2.757.338-.888.731-1.744 1.18-2.568-1.4.45-2.644 1.138-3.732 2.063A12.416 12.416 0 0 0 4.65 9.5Z"
                />
              </svg>
            </button>
            {/* Sign In Button */}
            <button
              className="group relative rounded-full px-6 py-2 border-2 border-[#9cee69] 
              text-sm lg:text-base font-semibold overflow-hidden
              focus:outline-none focus:ring-2 focus:ring-[#9cee69]
              hover:shadow-[0_0_15px_rgba(156,238,105,0.3)] transition-shadow duration-300"
            >
              <span className="text-[#9cee69] group-hover:text-[#2f823e] transition-colors duration-300">
                Sign in
              </span>
              <Leaf
                fill="#2f823e"
                stroke="none"
                className="absolute left-0 -translate-x-full group-hover:-translate-x-0 -rotate-45 
                group-hover:rotate-12 top-1/3 -translate-y-1/2 z-50 transition-all duration-500"
              />
              <div
                className="absolute h-[200%] -left-[100%] -top-full -z-50 w-[200%] 
              scale-0 rounded-[50%] group-hover:scale-100 -rotate-45 group-hover:rotate-0 
              bg-[#9cee69] transition-all duration-300"
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
