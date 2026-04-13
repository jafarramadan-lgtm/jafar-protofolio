"use client";
import ImgMediaCard from "./CardsProjects";
import Contact from "../contact";
import { useState } from "react";
export default function ProjectsClient() {
  const [projects, setProjects] = useState("all");
  const Pro = [
    {
      nameProject: "World Wide",
      code: "https://github.com/jafarramadan-lgtm/grony-vitual-world",
      demo: "https://grony-vitual-world.vercel.app/",
      description:
        "Virtual world observer [Ships, Planes, earthquake, fires, ISS, Nilesat satellites, Volcanoes] .",
      image: "./worlwide.png",
      tools: ["Next.js", "TailwindCSS", "Node.js"],
    },
    {
      nameProject: "Weather",
      description: "Syrian Weather website .",
      image: "./weather.png",
      code: "https://app.netlify.com/projects/chimerical-palmier-0e066e/deploys/6928a0da4119625ad3bebcc8",
      demo: "https://chimerical-palmier-0e066e.netlify.app/",
      tools: ["React.js", "Css", "Rest & API"],
    },
    {
      nameProject: "Main Chat",
      description: "Official chat site .",
      image: "./chat.png",
      code: "https://github.com/jafarramadan-lgtm/chat-app-finall",
      demo: "https://chat-app-finall-hgug.vercel.app/",
      tools: ["Next.js", "MongoDb", "Node.js"],
    },
    {
      nameProject: "Robic",
      description: "3d Robik's Cube .",
      image: "./robic.png",
      code: "https://github.com/jafarramadan-lgtm/robic",
      demo: "https://jafarramadan-lgtm.github.io/robic/",
      tools: ["Html", "Css", "js"],
    },
    {
      nameProject: "Chat",
      description: "The official page for the full chat site .",
      image: "./mainchat.png",
      code: "https://github.com/jafarramadan-lgtm/chat-app-finall",
      demo: "https://chat-app-finall-hgug.vercel.app/",
      tools: ["Next.js", "MongoDb", "Node.js"],
    },
    {
      nameProject: "Login",
      description: "Login and account creation page .",
      image: "./login.png",
      code: "https://github.com/jafarramadan-lgtm/progect2",
      demo: "https://jafarramadan-lgtm.github.io/progect2/",
      tools: ["Html", "Css", "js"],
    },
    {
      nameProject: "Football News",
      description: "Reliable football news website .",
      image: "./football.png",
      code: "https://github.com/jafarramadan-lgtm/football-front-end",
      demo: "https://football-front-end-rho.vercel.app/",
      tools: ["React.js", "FastAPI", "Rest "],
    },
    {
      nameProject: "Dashboard",
      description: "Dashboard page and status mangement .",
      image: "./dashboard.jpg",
      code: "https://github.com/jafarramadan-lgtm/test2",
      demo: "https://jafarramadan-lgtm.github.io/test2/",
      tools: ["Html", "Css", "js"],
    },
    {
      nameProject: "Countries",
      description: "General country information site .",
      image: "./countries.png",
      code: "https://app.netlify.com/projects/dapper-griffin-1e686a/deploys/693ff41583505930a88d6a35",
      demo: "https://dapper-griffin-1e686a.netlify.app/",
      tools: ["React.js", "FastAPI", "Sqlite"],
    },
    {
      nameProject: "CityCafe",
      description: "City Cafe product advertisement .",
      image: "/citycaffe.jpg",
      code: "https://github.com/jafarramadan-lgtm/city_cafe",
      demo: "https://jafarramadan-lgtm.github.io/city_cafe/",
      tools: ["Html", "Css", "js"],
    },
    {
      nameProject: "Aladhan",
      description: "Syrian  Adhan website .",
      image: "./aladhan.png",
      code: "https://github.com/jafarramadan-lgtm/aladhan",
      demo: "https://jafarramadan-lgtm.github.io/aladhan/",
      tools: ["React.js", "Rest ", "Css"],
    },
    {
      nameProject: "Adidas",
      description: "Adidas Shoes page .",
      image: "./adidas.png",
      code: "https://github.com/jafarramadan-lgtm/adidas",
      demo: "https://jafarramadan-lgtm.github.io/adidas/",
      tools: ["Html", "Css", "js"],
    },
    {
      nameProject: "AirPlane",
      description: "Air traffic controller and airline website .",
      image: "./airplane.png",
      code: "https://app.netlify.com/projects/celebrated-cat-f8c911/deploys/694c4550ff4b40f32c044a68",
      demo: "https://celebrated-cat-f8c911.netlify.app/",
      tools: ["React.js", "FastAPI", "Rest & API"],
    },
    {
      nameProject: "Avatar",
      code: "https://github.com/jafarramadan-lgtm/my-web",
      demo: "https://jafarramadan-lgtm.github.io/my-web/",
      description: "Avatar products website .",
      image: "./avatar.png",
      tools: ["Html", "Css", "js"],
    },
  ];
  const [projectArray, setProjectArray] = useState(Pro);
  const projectArrayMap = projectArray.map((i, _index) => {
    return (
      <ImgMediaCard
        key={_index}
        nameProject={i.nameProject}
        description={i.description}
        image={i.image}
        tools={i.tools}
        code={i.code}
        demo={i.demo}
      />
    );
  });

  return (
    <div className="w-full dark:text-white font-bold flex flex-col justify-between items-center">
      <div className="md:w-11/12 md:justify-between  sm:w-full  p-7 gap-4  flex   flex-col  md:text-2xl   rounded-2xl  shadow-2xl dark:bg-gray-900  items-start justify-center mt-10">
        <h1 className="sm:w-full sm:flex sm:justify-center sm:items-center">
          All Projects
        </h1>
        <p className="text-gray-500 italic sm:w-full sm:flex sm:justify-center sm:items-center">
          Here Are some of my projects
        </p>
        <div className="flex flex-wrap w-full justify-center gap-10  rounded-2xl  shadow-2xl  p-5">
          <div className="w-full flex justify-center items-center gap-4">
            <button
              onClick={() => {
                setProjectArray(Pro);
                setProjects("all");
              }}
              className={` p-2 ${projects === "all" ? "bg-blue-500   dark:bg-purple-600" : " bg-gray-600"}  text-white rounded-2xl text-lg`}
            >
              All
            </button>
            <button
              onClick={() => {
                setProjects("fullstack");
                setProjectArray([Pro[2], Pro[4], Pro[6], Pro[8], Pro[12]]);
              }}
              className={` p-2 ${projects === "fullstack" ? "bg-blue-500   dark:bg-purple-600" : " bg-gray-600"}  text-white rounded-2xl text-lg`}
            >
              FullStack
            </button>
            <button
              onClick={() => {
                setProjects("frontend");
                setProjectArray([
                  Pro[1],
                  Pro[3],
                  Pro[5],
                  Pro[7],
                  Pro[9],
                  Pro[10],
                  Pro[11],
                  Pro[13],
                ]);
              }}
              className={` p-2 ${projects === "frontend" ? "bg-blue-500   dark:bg-purple-600" : " bg-gray-600"}  text-white rounded-2xl text-lg`}
            >
              ForntEnd
            </button>
            <button
              onClick={() => {
                setProjects("backend");
                setProjectArray([
                  Pro[0],
                  Pro[2],
                  Pro[4],
                  Pro[6],
                  Pro[8],
                  Pro[12],
                ]);
              }}
              className={` p-2 ${projects === "backend" ? "bg-blue-500   dark:bg-purple-600" : " bg-gray-600"}  text-white rounded-2xl text-lg`}
            >
              BackEnd
            </button>
          </div>
          {projectArrayMap}
        </div>
      </div>
      <div
        id="contact"
        className="md:w-fit md:justify-between  sm:w-full  p-7 gap-4  flex   flex-col  md:text-2xl   rounded-2xl  shadow-2xl dark:bg-gray-950  items-start justify-center mt-10"
      >
        <h1>Get In Touch</h1>
        <p className="text-gray-500 italic">
          Move a Project in mind ? let&apos;s talk!
        </p>
        <Contact />
      </div>
    </div>
  );
}
