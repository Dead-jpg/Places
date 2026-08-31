import express from "express";
import { check } from "express-validator";
import checkAuth from "../middleware/check-auth.js";
import {
  getPlaceById,
  getPlacesByUserId,
  createPlace,
  updatePlace,
  deletePlace,
} from "../controllers/places-controllers.js";
import fileUpload from "../middleware/file-upload.js";
const router = express.Router(); // Router object to define routes for places

router.get("/:pid", getPlaceById);

router.get("/user/:uid", getPlacesByUserId);

router.use(checkAuth); // this middleware will execute for all the routes after this
// all the routes after this are protected i.e only logged in users can access these routes
router.post(
  "/",
  fileUpload.single("image"),
  [check("title").not().isEmpty(), check("description").isLength({ min: 5 })],
  createPlace,

);

router.patch(
  "/:pid",
  [check("title").not().isEmpty(), check("description").isLength({ min: 5 })],
  updatePlace,
);
router.delete("/:pid", deletePlace);
export default router; // Export the router to be used in app.js
