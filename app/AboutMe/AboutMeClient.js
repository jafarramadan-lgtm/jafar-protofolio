"use client";
import Image from "next/image";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SchoolIcon from "@mui/icons-material/School";
import BadgeIcon from "@mui/icons-material/Badge";
import GamepadIcon from "@mui/icons-material/Gamepad";
import BatteryChargingFullIcon from "@mui/icons-material/BatteryChargingFull";
import CustomizedProgressBars from "./linear";
import Groups2Icon from "@mui/icons-material/Groups2";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import BoltIcon from "@mui/icons-material/Bolt";
export default function AboutMeClient() {
  return (
    <div className="w-full font-bold flex flex-col justify-between items-center">
      <div className="md:w-11/12 md:justify-center   w-full  p-7 gap-4  flex   md:text-2xl   rounded-2xl  shadow-2xl dark:bg-gray-900  items-center justify-between mt-10">
        <div className="flex flex-col gap-4  w-4/12 md:w-5/12 text-wrap">
          <h1 className="text-3xl dark:text-white text-black">About Me</h1>
          <p className="text-gray-400 text-2xl">
            I&apos;m Jafar Ramadan. a Computer Engnering student at the
            Univercity of Homs And a full-stack Developer. I love turning ideas
            into real-word web applications.
            <br />
            <br />I enjoy learning new technologies and building project that
            solve real problem. My goal is to beacame a prefesional software
            engeneering and continue to learning projects.{" "}
          </p>

        
        </div>
        <Image
          className="rounded-2xl"
          width={200}
          height={150}
          src="/1776001650570.png"
          alt="a"
        />
      </div>  <div className="   md:justify-between  w-fit p-7 md:gap-4  flex   md:text-2xl  md:flex-row   rounded-2xl  shadow-2xl dark:bg-gray-950 dark:text-white  items-center justify-center mt-10">
            <p className="p-2 flex flex-col justify-center items-center">
              <BadgeIcon className="dark:text-purple-600" />
              <span>Name</span>
              <span className="text-gray-500 p-2 text-sm">Jafar Ramadan</span>
            </p>
            <p className="p-2 flex flex-col justify-center items-center">
              <SchoolIcon className="dark:text-purple-600" />{" "}
              <span>Univercity</span>
              <span className="text-gray-500 p-2 text-sm">
                {" "}
                Univercity of Homs
              </span>
            </p>{" "}
            <p className="p-2 flex flex-col justify-center items-center">
              <BatteryChargingFullIcon className="dark:text-purple-600" />
              <span>Study</span>
              <span className="text-gray-500 p-2 text-sm">
                {" "}
                Computer Enginering
              </span>
            </p>
            <p className="p-2 flex flex-col justify-center items-center">
              <LocationOnIcon className="dark:text-purple-600" />
              <span> Loaction</span>
              <span className="text-gray-500 p-2 text-sm"> Homs,Syria</span>
            </p>
          </div>
      <div id='skill' className="md:w-11/12 md:justify-start  sm:w-full  p-7 gap-4  flex flex-col  md:text-2xl   rounded-2xl  shadow-2xl dark:bg-gray-900    mt-10">
        <h1 className=" text-3xl dark:text-white text-black ">My Skills</h1>
        <p className="text-gray-500">Technologies And Tools I work with</p>
        <div className="flex w-full sm:w-full md:flex-row    sm:flex-col sm:items-start  justify-between ">
          <div className="md:w-5/12 sm:w-full flex dark:text-white flex-col justify-center gap-5 items-start">
            <span>Frontend</span>
            <section className="flex flex-col w-full">
              <div className="flex m-1 justify-between w-full  ">
                <span>HTML</span>
                <span>95%</span>
              </div>
              <CustomizedProgressBars num={95} className="m-0 " />
            </section>
            <section className="flex flex-col w-full">
              <div className="flex m-1 justify-between w-full  ">
                <span>Css</span>
                <span>93%</span>
              </div>
              <CustomizedProgressBars num={93} className="m-0 " />
            </section>{" "}
            <section className="flex flex-col w-full">
              <div className="flex m-1 justify-between w-full ">
                <span>JavaScript</span>
                <span>90%</span>
              </div>
              <CustomizedProgressBars num={90} className="m-0 " />
            </section>{" "}
            <section className="flex flex-col w-full">
              <div className="flex m-1 justify-between w-full  ">
                <span>React.js</span>
                <span>87%</span>
              </div>
              <CustomizedProgressBars num={87} className="m-0 " />
            </section>{" "}
            <section className="flex flex-col w-full">
              <div className="flex m-1 justify-between w-full ">
                <span>Next.js</span>
                <span>87%</span>
              </div>
              <CustomizedProgressBars num={87} className="m-0 " />
            </section>{" "}
            <section className="flex flex-col w-full">
              <div className="flex m-1 justify-between w-full  ">
                <span>TypeScript</span>
                <span>90%</span>
              </div>
              <CustomizedProgressBars num={90} className="m-0 " />
            </section>{" "}
            <section className="flex flex-col w-full">
              <div className="flex m-1 justify-between w-full  ">
                <span>TailwindCss</span>
                <span>89%</span>
              </div>
              <CustomizedProgressBars num={89} className="m-0 " />
            </section>
          </div>
          <div className="md:w-5/12 sm:w-full  flex gap-5  flex-col justify-center items-start dark:text-white">
            <div className="w-full gap-5 mt-4  flex flex-col justify-center items-start">
              <span>Backend</span>
              <section className="flex flex-col w-full">
                <div className="flex m-1 justify-between w-full  ">
                  <span>Node.js</span>
                  <span>80%</span>
                </div>
                <CustomizedProgressBars num={80} className="m-0 " />
              </section>{" "}
              <section className="flex flex-col w-full">
                <div className="flex m-1 justify-between w-full  ">
                  <span>Python [FastAPI]</span>
                  <span>90%</span>
                </div>
                <CustomizedProgressBars num={90} className="m-0 " />
              </section>{" "}
            </div>
            <div className="w-full gap-5 mt-4 flex flex-col justify-center items-start">
              <span>DataBase</span>
              <section className="flex flex-col w-full ">
                <div className="flex m-1  justify-between w-full  ">
                  <span>MongoDb</span>
                  <span>85%</span>
                </div>
                <CustomizedProgressBars num={85} className="m-0 " />
              </section>{" "}
              <section className="flex flex-col w-full">
                <div className="flex m-1  justify-between w-full   ">
                  <span>Sqlite</span>
                  <span>90%</span>
                </div>
                <CustomizedProgressBars num={90} className="m-0 " />
              </section>{" "}
            </div>
          </div>
        </div>
        <div className="my-4 shadow-2xl sm:w-full md:w-full flex justify-around items-center p-3 rounded">
          <section className="flex gap-2 items-center justify-center dark:text-white">
            <GamepadIcon />
            <span>Clean Code</span>
          </section>
          <section className="flex gap-2 items-center justify-center dark:text-white">
            <EmojiObjectsIcon />
            <span>Problem Solving</span>
          </section>
          <section className="flex gap-2 items-center justify-center dark:text-white">
            <BoltIcon />
            <span>Fast Learning</span>
          </section>
          <section className="flex gap-2 items-center justify-center dark:text-white">
            <Groups2Icon />
            <span>Team Player</span>
          </section>
        </div>
      </div>
    
    </div>
  );
}
