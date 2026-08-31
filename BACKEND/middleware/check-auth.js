import HttpError from "../models/http-error.js";
import jwt from "jsonwebtoken"
export default (req, resp, next) => {

    if (req.method === "OPTIONS") {
        return next();
    }
    try {
        const token = req.headers.authorization.split(' ')[1]; //[1] => 'authorization': 'Bearer TOKEN' 
        if (!token) {
            throw new Error("Authentication failed!")

        }
        const decodetoken = jwt.verify(token, process.env.JWT_KEY);
        req.userData = { userId: decodetoken.userId }; // req.userData is just a made up keyword that we can use any time
        next();

    } catch (err) {
        const error = new HttpError(
            "Authentication failed!",
            401
        )
        return next(error);
    }

}
