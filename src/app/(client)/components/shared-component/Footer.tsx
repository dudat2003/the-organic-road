import React from "react";
import { Send } from "lucide-react";
type Props = {};

const Footer = (props: Props) => {
  return (
    <footer className="  px-[5%] lg:px-[10%]  py-[5%]  bg-gradient-to-b from-[#171a17] to-[#0c1a0c]   ">
      <div className="  m-auto  justify-between items-center gap-4 flex flex-col-reverse md:flex-row">
        <div className=" md:space-y-6    w-full md:w-1/4 ">
          <div className=" text-white text-4xl font-medium   leading-loose">
            Other
          </div>
          <div className="text-[#969696] text-xl font-light leading-tight flex-col   gap-2 flex">
            <div className="">Wholesale</div>
            <div className="">Affiliate</div>
            <div className=" ">Privacy Policy</div>
            <div className=" ">Terms and Refunds</div>
            <div className=" ">Standard Terms and Conditions</div>
            <div className=" ">Accessibility Statement</div>
            <div className=" ">Reviews</div>
            <div className=" ">Sitemap</div>
          </div>
        </div>
        <div className="  flex-col   gap-9 flex">
          <div className="  text-white flex flex-col gap-3    ">
            <p className="  text-4xl font-medium   leading-loose">
              Join Our Mailing List
            </p>

            <form className="relative w-full ">
              <input
                id="email"
                name="email"
                type="email"
                placeholder=" "
                className="border-b rounded-none w-full border-gray-300 py-1 focus:border-b-2 focus:border-white transition-colors focus:outline-none peer bg-inherit  "
              />
              <label
                htmlFor="email"
                className="absolute -top-4 text-xs left-0 text-gray-300 cursor-text peer-focus:text-xs peer-focus:-top-4 transition-all peer-focus:text-white peer-placeholder-shown:top-1 peer-placeholder-shown:text-sm"
              >
                Enter Email
              </label>
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:rotate-45 peer-focus:rotate-45 transition-all duration-300 peer-focus:scale-110 "
              >
                <Send size={20} />
              </button>
            </form>

            <div className=" text-[#969696] md:text-xl font-light leading-tight">
              Get access to exclusive product releases, offers, and events.
            </div>
          </div>
          <div className="   space-y-4  ">
            <div className=" text-white font-medium text-4xl  ">Follow us</div>
            <div className="   flex gap-[10%]">
              {/* facebook */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="35"
                height="35"
                fill="none"
                viewBox="0 0 35 35"
              >
                <path
                  fill="#fff"
                  d="M32.083 17.5c0-8.05-6.533-14.583-14.583-14.583S2.916 9.45 2.916 17.5c0 7.058 5.017 12.935 11.667 14.292v-9.917h-2.917V17.5h2.917v-3.646a5.11 5.11 0 0 1 5.104-5.104h3.646v4.375h-2.916c-.803 0-1.459.656-1.459 1.458V17.5h4.375v4.375h-4.375V32.01c7.365-.729 13.125-6.941 13.125-14.51Z"
                />
              </svg>
              {/* telegram */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="35"
                height="35"
                fill="none"
                viewBox="0 0 35 35"
              >
                <path
                  fill="#fff"
                  d="M17.5 2.917C9.45 2.917 2.916 9.45 2.916 17.5S9.45 32.083 17.5 32.083 32.083 25.55 32.083 17.5 25.55 2.917 17.5 2.917Zm6.767 9.916c-.22 2.304-1.167 7.905-1.648 10.486-.205 1.094-.613 1.458-.992 1.502-.846.073-1.488-.554-2.304-1.094-1.284-.846-2.013-1.37-3.252-2.188-1.444-.947-.51-1.472.32-2.318.22-.219 3.953-3.617 4.026-3.923a.292.292 0 0 0-.073-.263c-.088-.072-.205-.043-.307-.029-.13.03-2.173 1.386-6.154 4.069-.583.394-1.108.598-1.575.583-.525-.014-1.517-.291-2.26-.54-.919-.291-1.634-.451-1.575-.962.029-.262.393-.525 1.079-.802 4.258-1.852 7.087-3.077 8.502-3.66 4.054-1.692 4.885-1.984 5.44-1.984.116 0 .393.03.568.175.146.117.19.277.204.394-.014.088.015.35 0 .554Z"
                />
              </svg>
              {/* instagram */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="35"
                height="35"
                fill="none"
                viewBox="0 0 35 35"
              >
                <path
                  fill="#fff"
                  d="M11.375 2.917h12.25c4.666 0 8.458 3.791 8.458 8.458v12.25a8.459 8.459 0 0 1-8.458 8.458h-12.25c-4.667 0-8.459-3.791-8.459-8.458v-12.25a8.458 8.458 0 0 1 8.459-8.458Zm-.292 2.916a5.25 5.25 0 0 0-5.25 5.25v12.834a5.247 5.247 0 0 0 5.25 5.25h12.833a5.25 5.25 0 0 0 5.25-5.25V11.083a5.247 5.247 0 0 0-5.25-5.25H11.083Zm14.073 2.188a1.823 1.823 0 1 1 0 3.646 1.823 1.823 0 0 1 0-3.646ZM17.5 10.208a7.291 7.291 0 1 1 0 14.583 7.291 7.291 0 0 1 0-14.583Zm0 2.917a4.375 4.375 0 1 0 0 8.75 4.375 4.375 0 0 0 0-8.75Z"
                />
              </svg>
              {/* x */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="35"
                height="35"
                fill="none"
                viewBox="0 0 35 35"
              >
                <path
                  fill="#fff"
                  d="m20.416 15.157 11.403-12.97h-2.703l-9.903 11.26-7.906-11.26h-9.12l11.957 17.026-11.957 13.6H4.89L15.343 20.92l8.348 11.892h9.122L20.416 15.157Zm-3.701 4.207-1.212-1.698L5.863 4.18h4.151l7.781 10.888 1.208 1.697 10.113 14.153h-4.15l-8.251-11.554Z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
