import express from "express";
import bodyParser from "body-parser";
import placesRoutes from "./routes/places-routes.js";
import usersRoutes from "./routes/users-routes.js";
import fs from 'fs';
import path from "path";
// import HttpError from "./models/http-error.js";
import mongoose from "mongoose";
import cors from "cors";
const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/uploads/images", express.static(path.join('uploads', 'images')));
app.use(express.static(path.join('public'))); //  this will basically serve the frotnend files

app.use("/api/places", placesRoutes);
app.use("/api/users", usersRoutes);

app.use((req, resp, next) => {
  // used to handle invalid routes by sending the index.html file so that the react router can handle the route
  resp.sendFile(path.resolve(__dirname, 'public', 'index.html'));

})

app.use((req, resp, next) => {
  // This middleware will be executed if no route matches the incoming request
  const error = new Error("Could not find this route", 404);
  throw error;
});

app.use((error, req, resp, next) => {

  if (req.file) {
    fs.unlink(req.file.path, (err) => {
      console.log(err);
    })

  }
  // This is an error handling middleware that will be executed if any of the previous middlewares throw an error
  if (resp.headerSent) {
    return next(error);
  }
  const statusCode = typeof error.code === "number" && error.code >= 100 && error.code < 600 ? error.code : 500;
  resp.status(statusCode);
  resp.json({ message: error.message || "An unknown error occured!" });
});

mongoose
  .connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.zlpffjq.mongodb.net/places`)
  .then(() => {
    app.listen(process.env.PORT || 3200);
  })
  .catch(err => {
    console.log(err)
  })

