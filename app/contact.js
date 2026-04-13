"use client";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
export default function Contact() {
  return (
    <div className="flex w-3/12  gap-8">
      <a target="_blank">
        {" "}
        <GitHubIcon />
      </a>
      <a href="https://www.instagram.com/jafar.ramadan0?igsh=b2JwNm160W1teWVi" target="_blank">
        {" "}
        <InstagramIcon className="text-red-700" />
      </a>{" "}
      <a href="https://www.linkedin.com/in/gafer-ramadan-5a852a395?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank">
        {" "}
        <LinkedInIcon />
      </a>
      <a href="mailto:ramadangafer5@gmail.com" >
        {" "}
        <MailOutlinedIcon />
      </a>{" "}
    </div>
  );
}
