import HttpError from "../models/http-error.js";

import { validationResult } from "express-validator";
import User from "../models/user.js"
import bcrpt from "bcryptjs"
import jwt from "jsonwebtoken";


const getUsers = async (req, resp, next) => {

  let getusers;

  try {
    getusers = await User.find({}, '-password');

  } catch (err) {
    const error = new HttpError("Fetching failed ! , Pls try again", 500)
    return next(error)
  }
  resp.json({
    users: getusers.map(user => user.toObject({ getters: true }))
  });
};

const signup = async (req, resp, next) => {
  const error = validationResult(req);

  if (!error.isEmpty()) {

    return next(new HttpError("Invalid values passed , pls try again", 422));
  }
  const { name, email, password } = req.body;

  let existingUser;
  try {
    existingUser = await User.findOne({ email: email })

  } catch (err) {
    const error = new HttpError(
      "Something went wrong , Pls try again",
      500
    )
    return next(error)
  }
  if (existingUser) {
    const error = new HttpError(
      "User already exists , please login instead",
      422
    )
    return next(error)
  }
  let hashedPassword;
  try {
    hashedPassword = await bcrpt.hash(password, 12); // 12 detemines the how complex the hash would be

  } catch (err) {

    const error = new HttpError('Could not create user , pls try again', 500)
    return next(error);

  }
  const createUser = new User({
    name,
    email,
    password: hashedPassword,
    places: [],
    image: req.file.path

  });

  try {
    await createUser.save();
  } catch (err) {
    const error = new HttpError(
      "Signup failed , pls try again",
      500
    )
    return next(error)
  }

  let token;
  try {
    token = jwt.sign({ userId: createUser.id, email: createUser.email }, process.env.JWT_KEY, { expiresIn: '1h' })

  } catch (err) {
    const error = new HttpError(
      "Signup failed , pls try again",
      500
    )
    return next(error)
  }
  resp.status(201).json({ userId: createUser.id, email: createUser.email, token: token });
};

const login = async (req, resp, next) => {
  const { email, password } = req.body;

  let existingUser;
  try {
    existingUser = await User.findOne({ email: email })
  } catch (err) {
    const error = new HttpError(
      "Something went wrong , Pls try again",
      500
    )
    return next(error)
  }
  if (!existingUser) {
    const error = new HttpError(
      "Invalid credentials , please try again",
      403
    )
    return next(error)
  }

  let isValidPassword = false;
  try {
    isValidPassword = await bcrpt.compare(password, existingUser.password)
  }
  catch (err) {
    const error = new HttpError(
      "Login failed , pls try again",
      500
    )
    return next(error);
  }

  let token;
  try {
    token = jwt.sign({ userId: existingUser.id, email: existingUser.email }, 'supersecret_dont_share', { expiresIn: '1h' })

  } catch (err) {
    const error = new HttpError(
      "Login failed , pls try again",
      500
    )
    return next(error);
  }


  if (!isValidPassword) { // this condition will only execute when the hashed password and the password entered by the user are not same 
    const error = new HttpError(
      "Invalid credentials , pls try again", 403
    )
    return next(error);
  }







  resp.json({ userId: existingUser.id, email: existingUser.email, token: token });
};


export { getUsers, signup, login };
