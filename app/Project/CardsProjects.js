"use client";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function ImgMediaCard({
  nameProject,
  description,
  image,
  code,
  demo,
  tools,
}) {
  const toolsMap = tools.map((e, index) => {
    return (
      <CardContent key={index}>
        <Typography variant="h5" component="div">
          {e}
        </Typography>
      </CardContent>
    );
  });
  return (
    <Card
      sx={{ maxWidth: 370 }}
      className="dark:!bg-gray-700 !bg-gray-100 dark:!text-white"
    >
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={image}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {nameProject}
        </Typography>
        <Typography variant="body2">{description}</Typography>
      </CardContent>
      <div className="flex">{toolsMap}</div>
      <CardActions>
        <Button
          size="large"
          className="!text-white shadow-2xl shadow-blue-500 !bg-gray-500"
        >
          <a target="_blank" href={demo}>
            Use Demo
          </a>
        </Button>
        <Button
          size="large"
          className="!text-white shadow-2xl shadow-blue-500 !bg-gray-500"
        >
          <a target="_blank" href={code}>
            {" "}
            Code
          </a>{" "}
        </Button>
      </CardActions>
    </Card>
  );
}
