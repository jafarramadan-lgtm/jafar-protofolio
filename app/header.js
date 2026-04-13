"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
export default function Hearder() {
  const [them, setthem] = useState("light");
  const router = usePathname();
  useEffect(() => {
    
    if (them === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [them]);
  const toggleThem = () => {
    setthem(them === "light" ? "dark" : "light");
  };

  return (
    <div className="flex font-bold flex-wrap justify-start md:justify-around  md:w-full text-sm  md:text-3xl p-4 md:p-10 text-black dark:text-white">
      <div className="flex text-2xl  justify-between gap-2 items-center  ">
        <span className="dark:text-purple-800 text-blue-600"> &lt;</span> JR
        <span className="dark:text-purple-800  text-blue-600"> &gt;</span>
      </div>
      <div className="flex  justify-center     gap-5 items-center md:w-8/12">
        <Link
          href="/Home"
          className={`cursor-pointer m-2 ${router === "/Home"||router==='/' ? "dark:text-purple-700 text-blue-600" : "text-black dark:text-white"}`}
        >
          Home
        </Link>
        <Link
          href="./AboutMe"
          className={`cursor-pointer m-2 ${router==="/AboutMe"   ? "dark:text-purple-700 text-blue-600" : "text-black dark:text-white"}`}
        >
          About
        </Link>
        <Link
          href="./AboutMe#skill"
          className={`cursor-pointer m-2 ${router === "/AboutMe#skill" ? "dark:text-purple-700 text-blue-600" : "text-black dark:text-white"}`}
        >
          Skill
        </Link>
        <Link
          href="./Project"
          className={`cursor-pointer m-2 ${router === "/Project" ? "dark:text-purple-700 text-blue-600" : "text-black dark:text-white"}`}
        >
          Projects
        </Link>
        <Link
          href="./Project#contact"
          className={`cursor-pointer m-2 ${router === "/Project#contact" ? "dark:text-purple-700 text-blue-600" : "text-black dark:text-white"}`}
        >
          Contact
        </Link>
      </div>{" "}
      <div className="flex  justify-end  gap-2 items-center md:w-fit">
        <button onClick={toggleThem}>
          {them === "dark" ? (
            <DarkModeRoundedIcon />
          ) : (
            <LightModeRoundedIcon
              fontSize="large"
              className="text-yellow-500"
            />
          )}
        </button>
        <a  download href= "/Jafar_Ramadan.pdf"  className="cursor-pointer dark:bg-purple-800 bg-blue-600 p-3 text-white rounded-2xl  ">
          Download CV
        </a>
      </div>
    </div>
  );
}
