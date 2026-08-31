import HttpError from "../models/http-error.js";
import { v4 as uuid } from "uuid";
import { validationResult } from "express-validator";
import mongoose, { mongo } from "mongoose";
import Place from "../models/place.js";
import User from "../models/user.js";
import place from "../models/place.js";
import fs from 'fs';

const getPlaceById = async (req, resp, next) => {
  const placeId = req.params.pid;
  let place;

  try {
    place = await Place.findById(placeId);

  } catch (err) {
    const error = new HttpError(
      "Something went wrong , Pls try again",
      500

    )
    return next(error)
  }
  if (!place) {
    const error = new HttpError(
      "Could not find a place for the provided id.",
      404
    )
    return next(error)
  }
  resp.json({ place: place.toObject({ getters: true }) });
};

const getPlacesByUserId = async (req, resp, next) => {
  const userId = req.params.uid;
  let Userwithplaces;
  try {
    Userwithplaces = await User.findById(userId).populate('places');
  } catch (err) {
    const error = new HttpError(
      "Something went wrong , Pls try again",
      500

    )
    return next(error)
  }

  if (!Userwithplaces) {
    return next(
      new HttpError("Could not find places for the provided user id.", 404),
    );
  }
  resp.json({ places: Userwithplaces.places.map(place => place.toObject({ getters: true })) });
};

const createPlace = async (req, resp, next) => {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    console.log(error);
    throw new HttpError("Invalid Inputs passed , Pls check your data", 422);
  }
  const { title, description, coordinates, address } = req.body;

  const createdPlace = new Place({

    title,
    description,
    // location: coordinates,
    address,
    image: req.file.path,
    creator: req.userData.userId, // using the id from the token
  });

  let user;

  try {
    user = await User.findById(req.userData.userId);
  } catch (err) {
    const error = new HttpError(
      "Creating place failed , Pls try again",
      500
    )
    return next(error)
  }

  if (!user) {
    const error = new HttpError(
      "Could not find user for provided id",
      404
    )
    return next(error)
  }



  try {
    const sess = await mongoose.startSession();
    sess.startTransaction();
    await createdPlace.save({ session: sess });
    user.places.push(createdPlace);
    await user.save({ session: sess });
    await sess.commitTransaction();

    console.log(user);
  } catch (err) {
    try {
      await createdPlace.save();
      user.places.push(createdPlace);
      await user.save();
    } catch (saveErr) {
      const error = new HttpError(
        "Creating place failed, Pls try again",
        500
      )
      return next(error)
    }
  }


  resp.status(201).json({ place: createdPlace });
};

const updatePlace = async (req, resp, next) => {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    console.log(error);
    throw new HttpError("Invalid Inputs passed , pls try again", 422);
  }
  const { title, description } = req.body;
  const placeId = req.params.pid;

  let place;

  try {
    place = await Place.findById(placeId);

  } catch (err) {
    const error = new HttpError(
      "Something went wrong , Pls try again",
      500

    )
    return next(error)
  }
  if (place.creator.toString() !== req.userData.userId) { // req.userData is coming fron 
    const error = new HttpError(
      "You are not allowed to acess this place",
      401
    )
    return next(error)

  }

  place.title = title;
  place.description = description;

  try {
    await place.save();
  } catch (err) {
    const error = new HttpError(
      "Updating place failed, Pls try again",
      500
    )
    return next(error)
  }


  resp.status(200).json({ place: place.toObject({ getters: true }) });
};
const deletePlace = async (req, resp, next) => {
  const placeId = req.params.pid;

  let place;

  try {
    place = await Place.findById(placeId).populate("creator");
  } catch (err) {
    const error = new HttpError(
      "Something went wrong, could not delete place.",
      500
    );
    return next(error);
  }

  if (!place) {
    const error = new HttpError(
      "Could not find place for this id.",
      404
    );
    return next(error);
  }

  if (!place.creator) {
    const error = new HttpError(
      "Could not find creator for this place.",
      404
    );
    return next(error);
  }

  if (place.creator.id.toString() !== req.userData.userId) {
    const error = new HttpError(
      "You are not allowed to delete this place",
      401
    );
    return next(error);

  }

  const imagePath = place.image;
  try {
    const sess = await mongoose.startSession();
    sess.startTransaction();
    await place.deleteOne({ session: sess })
    place.creator.places.pull(place);
    await place.creator.save({ session: sess })
    await sess.commitTransaction();
  } catch (err) {
    const error = new HttpError(
      "Something went wrong, could not delete place.",
      500
    );
    console.log(err);
    return next(error);
  }
  fs.unlink(imagePath, (err) => {
    console.log(err);
  })
  resp.status(200).json({ message: "Place Deleted" });
};
export {
  getPlaceById,
  getPlacesByUserId,
  createPlace,
  updatePlace,
  deletePlace,
};
