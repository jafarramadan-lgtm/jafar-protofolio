"use client";
import CircleRoundedIcon from "@mui/icons-material/CircleRounded";
import Avatar from "@mui/material/Avatar";
import Contact from "../contact";
import Link from "next/link";

import Image from "next/image";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
export default function MyHomeClient() {
  const [copy, setcopy] = useState(false);
  const code = `const developer={
        name:'jafar',
        role:'Full Stack Developer',
        skills:{'React.js,Node.js,MongoDb,FastAPI,Next.js,TailwindCSS},
        position:'Building Website' 

    }`;
  const [skill, setSkill] = useState("frontEnd");
  const [toolsSkill, setToolsSkill] = useState([
    { img: "/html.png", name: "Html" },
    { img: "/css.png", name: "CSS3" },
    { img: "/js.png", name: "JavaScript" },
    { img: "/react.png", name: "React.js" },
    { img: "/next.png", name: "Next.js" },
    { img: "/type.png", name: "TypeScript" },
    { img: "/tailwind.png", name: "TailwindCss" },
  ]);
  const toolsSkillMap = toolsSkill.map((e, _index) => {
    return (
      <div
        key={_index}
        className="rounded-xl flex shadow-2xl shadow-black  w-fit flex-col justify-center items-center gap-3 dark:bg-gray-800 p-3"
      >
        <Image width={200} height={200} src={e.img} alt="a" />
        <h1>{e.name}</h1>
      </div>
    );
  });
  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setcopy(true);
    setTimeout(() => {
      setcopy(false);
    }, 2000);
  };
  return (
    <div className="flex flex-col justify-center items-center p-3 w-full font-bold text-black dark:text-white">
      <div className="flex  md:p-4  justify-around items-center  w-full  ">
        <div className="flex flex-col gap-4 p-4 w-5/12">
          <h1 className="p2 w-fit dark:bg-gray-800 dark:text-gray-400 bg-amber-50 rounded-2xl p-2 ">
            <CircleRoundedIcon className="text-green-500 max-w-2 max-h-2 m-2" />
            Available for work
          </h1>
          <p className="text-4xl  ">Hi, I&apos;m</p>
          <h1 className="text-4xl   dark:text-purple-600 text-blue-500">
            Jafar Ramadan
          </h1>
          <p className="text-4xl ">Full Stack Developer</p>
          <p className="text-2xl italic tracking-wide   dark:text-gray-500 text-wrap">
            Computer Engineering student at university of Homs. I build modern
            web application with clean code and great user experiences.
          </p>
          <div className="w-1/2 flex justify-between   ">
            <Link
              href={"/Project"}
              className="p-5 m-2  bg-blue-500 dark:bg-purple-700 whitespace-normal shadow-lg shadow-indigo-500/50  rounded-2xl   "
            >
              View Projects
            </Link>
            <Link
              href={"/Project#contact"}
              className="p-5 m-2 text-black dark:text-white  rounded-2xl   shadow-lg shadow-indigo-500/50 dark:bg-gray-900"
            >
              Contact Me
            </Link>
          </div>
          <Contact />
        </div>
        <div className="ml-4 flex justify-center items-center w-5/12">
          <Avatar
            className=" border-blue-400   dark:border-purple-600 border-4"
            sx={{ width: 250, height: 250, position: 40 }}
            src="/1776001650590.png"
          />
        </div>
      </div>
      <div className="md:w-9/12 w-full p-7  flex md:text-2xl justify-around rounded-2xl     shadow-2xl dark:bg-gray-900 dark:text-white text-blue-500">
        <h1 className="flex flex-col justify-center items-center ">
          +15
          <p className="md:text-lg text-black dark:text-white">
            Projects Compieted
          </p>
        </h1>
        <h1 className="flex flex-col justify-center items-center">
          +3
          <p className="md:text-lg text-black dark:text-white">
            Years Of Learning
          </p>
        </h1>
        <h1 className="flex flex-col justify-center items-center">
          +5
          <p className="text-black md:text-lg dark:text-white">Technologic</p>
        </h1>
        <h1 className="flex flex-col justify-center items-center">
          100%
          <p className="md:text-lg text-black dark:text-white">Passion</p>
        </h1>
      </div>
      <div className="md:w-9/12 w-full p-7 gap-4  flex flex-col md:text-2xl  rounded-2xl  shadow-2xl dark:bg-gray-900  items-center justify-center mt-10">
        <h1>Tech Stack</h1>
        <p className="text-sm text-gray-500">Technologies I work with</p>
        <div className=" flex md:flex-row flex-wrap gap-5 mb-3 w-full justify-around">
          <button
            onClick={() => {
              setSkill("frontEnd");
              setToolsSkill([
                { img: "/html.png", name: "Html" },
                { img: "/css.png", name: "CSS3" },
                { img: "/js.png", name: "JavaScript" },
                { img: "/react.png", name: "React.js" },
                { img: "/next.png", name: "Next.js" },
                { img: "/type.png", name: "TypeScript" },
                { img: "/tailwind.png", name: "TailwindCss" },
              ]);
            }}
            className={` p-2 ${skill === "frontEnd" ? "bg-blue-500   dark:bg-purple-600" : " bg-gray-600"}  text-white rounded-2xl text-lg`}
          >
            FrontEnd
          </button>
          <button
            onClick={() => {
              setSkill("backend");
              setToolsSkill([
                { img: "/fast.png", name: "FastAPI" },
                { img: "/npde.png", name: "Node.js" },
              ]);
            }}
            className={` p-2 ${skill === "backend" ? "bg-blue-500   dark:bg-purple-600" : " bg-gray-600"}  text-white rounded-2xl text-lg`}
          >
            BackEnd
          </button>
          <button
            onClick={() => {
              setSkill("database");
              setToolsSkill([
                { img: "/mongo.png", name: "MongoDB" },
                { img: "/sqlite.png", name: "Sqlite" },
              ]);
            }}
            className={` p-2 ${skill === "database" ? "bg-blue-500   dark:bg-purple-600" : " bg-gray-600"}  text-white rounded-2xl text-lg`}
          >
            Database
          </button>
          <button
            onClick={() => {
              setToolsSkill([
                { img: "/python.png", name: "Python" },
                { img: "/c++.png", name: "C++" },
                { img: "/java.png", name: "Java" },
              ]);
              setSkill("languge");
            }}
            className={` p-2 ${skill === "languge" ? "bg-blue-500   dark:bg-purple-600" : " bg-gray-600"}  text-white rounded-2xl text-lg`}
          >
            Language
          </button>
          <button
            onClick={() => {
              setToolsSkill([
                { img: "/git.png", name: "Github" },
                { img: "/jwt.png", name: "JWT" },
                { img: "/mui.png", name: "Mui" },
                { img: "/api.png", name: "Rest & API" },
              ]);
              setSkill("tools");
            }}
            className={` p-2 ${skill === "tools" ? "bg-blue-500   dark:bg-purple-600" : " bg-gray-600"}  text-white rounded-2xl text-lg`}
          >
            Tools{" "}
          </button>
        </div>
        <div className="md:flex md:flex-row flex flex-wrap justify-center gap-3   w-full md:justify-around">
          {toolsSkillMap}
        </div>
      </div>
      <div className="md:w-9/12 w-full p-7 gap-4  flex flex-col md:text-2xl  rounded-2xl  shadow-2xl dark:bg-gray-900  items-center justify-center mt-10">
        <div className="flex justify-between w-full">
          <h1>Featured Projects</h1>
          <Link
            href={"/Project"}
            className="dark:bg-gray-600 p-3 rounded-2xl cursor-pointer"
          >
            View All Projects
          </Link>
        </div>
        <div className="w-full flex flex-col   md:justify-between md:flex-row  gap-4 dark:bg-gray-900 ">
          <div className="flex md:w-3/12 p-4 flex-col gap-4 items-center  md:justify-center rounded-2xl dark:bg-gray-800">
            <Image width={300} height={300}  src={"/chat.png"} alt="a" />
            <p className="text-2xl p-2 bg-blue-400 text-white dark:bg-purple-500 rounded-2xl">
              Full-Stack
            </p>
            <h2 className="text-3xl ">Digital Chat Platform</h2>
            <p className="text-xl  text-wrap text-gray-500 dark:text-gray-500">
              Modern Digital Chat Platform web app with Next.js, Node.js And MongoDb
            </p>{" "}
            <div className="md:w-full text-sm  w-7/12 flex justify-between">
              <p className="dark:bg-gray-500 rounded-2xl p-2 shadow-2xl">
                Next.js
              </p>
              <p className="dark:bg-gray-500 rounded-2xl p-2 shadow-2xl">
                MongoDB
              </p>
              <p className="dark:bg-gray-500 rounded-2xl p-2 shadow-2xl ">
                Node.js
              </p>
            </div>
          </div>
          <div className="flex md:w-3/12 p-4 flex-col gap-4 items-center justify-center rounded-2xl dark:bg-gray-800">
            <Image width={300} height={300} src={"/worlwide.png"} alt="a" />
            <p className="text-2xl p-2 bg-blue-400 text-white dark:bg-purple-500 rounded-2xl">
              Full-Stack
            </p>
            <h2 className="text-3xl ">Digital World Platform</h2>
            <p className="text-xl text-wrap text-gray-500 dark:text-gray-500">
              Modern Digital World Platform  web app with Next.js, Node.js And TailwindCSS
            </p>{" "}
            <div className="md:w-full text-sm w-6/12 flex justify-between">
              <p className="dark:bg-gray-500 rounded-2xl p-2 shadow-2xl">
                Next.js
              </p>
              <p className="dark:bg-gray-500 rounded-2xl p-2 shadow-2xl">
                Node.js
              </p>
              <p className="dark:bg-gray-500 rounded-2xl p-2 shadow-2xl">
                TailwindCSS
              </p>
            </div>
          </div>{" "}
          <div className="flex md:w-3/12 p-4 flex-col gap-4 items-center justify-center rounded-2xl dark:bg-gray-800">
            <Image width={300} height={300}  src={"/football.png"} alt="a" />
            <p className="text-2xl p-2 text-white bg-blue-400 dark:bg-purple-500 rounded-2xl">
              Full-Stack
            </p>
            <h2 className="text-3xl ">Sports News Platform</h2>
            <p className="text-xl text-wrap text-gray-500 dark:text-gray-500">
              Modern Sports News Platform web app with Next.js, FastAPI And Sqlite
            </p>
            <div className="md:w-full text-sm w-6/12 flex justify-between">
              <p className="dark:bg-gray-500 rounded-2xl p-2 shadow-2xl">
                React.js
              </p>
              <p className="dark:bg-gray-500 rounded-2xl p-2 shadow-2xl">
                Sqlite
              </p>
              <p className="dark:bg-gray-500 rounded-2xl p-2 shadow-2xl">
                FastAPI
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-9/12 flex  flex-col md:flex-row p-7 gap-4  md:text-2xl  rounded-2xl  shadow-2xl dark:bg-gray-900  items-center justify-center mt-10">
        <div className="md:w-4/12 gap-5     ">
          <h2 className="text-2xl p-4">
            Let&apos;s build somethin amazing{" "}
            <span className="dark:text-purple-800 text-blue-500 text-3xl">
              {" "}
              tohether
            </span>
          </h2>
          <p className="dark:text-gray-500 p-4 mb-4">
            I&apos;m always interested in new opportunities and exiciting
            projects.
          </p>
          <a
            href="mailto:ramadangafer5@gmail.com"
            className="p-4    bg-blue-500  dark:bg-purple-600 rounded-2xl  shadow-2xl dark:text-white "
          >
            Get in Touch
          </a>
        </div>
        <div className="w-full md:w-6/12 rounded-xl flex   justify-between items-start bg-black  p-3 ">
          <pre className="overflow-auto   pr-10">
            <code className="text-green-400 ">{code}</code>
          </pre>
          <button onClick={handleCopy}>
            {copy ? (
              <Check size={32} className="text-green-100" />
            ) : (
              <Copy size={32} className="text-green-700" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
