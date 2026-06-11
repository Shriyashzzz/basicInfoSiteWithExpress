import express from "express";
import { error } from "node:console";
import fs from "node:fs";
//INITILAIZE THE APP VARIABLE, i.e OUR SERVER
const app = express();
// defining the routes

//for home page
app.get("/", (request, response) => {
  fs.readFile(`${import.meta.dirname}/home.html`, (error, html) => {
    if (error) {
      console.log(error);
      throw error;
    }
    response.setHeader("Content-Type", "text/html");
    response.send(html);
  });
});
//for about page
app.get("/about", (request, response) => {
  fs.readFile(`${import.meta.dirname}/about.html`, (error, html) => {
    if (error) {
      console.log(error);
      throw error;
    }
    response.setHeader("Content-Type", "text/html");
    response.send(html);
  });
});

//repsosnds with comtact me page
app.get("/contact-me", (request, response) => {
  fs.readFile(`${import.meta.dirname}/contact-me.html`, (error, html) => {
    if (error) {
      console.log(error);
      throw error;
    }
    response.setHeader("Content-Type", "text/html");
    response.send(html);
  });
});

// Catch-all route for bad links
app.all("*splat", (request, response) => {
  response.sendFile(`${import.meta.dirname}/404.html`, (error) => {
    if (error) {
      throw error;
    }
  });
});

//defining port nuber for the server
const PORT = process.env.PORT || 3000;
//we tell the server to listen to incoming request on whatever port we sepcify via localhost
app.listen(PORT, (error) => {
  if (error) {
    console.log(error);
    throw error;
  }
  console.log("My first Express app - listening on port ", PORT);
});
